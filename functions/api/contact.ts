interface Env {
  RESEND_API_KEY?: string;
  CONTACT_FROM_EMAIL?: string;
  CONTACT_TO_EMAIL?: string;
  CONTACT_FORM_TEST_MODE?: string;
  CONTACT_FORM_ENVIRONMENT?: string;
}

interface Context {
  request: Request;
  env: Env;
}

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
    },
  });

const escapeHtml = (value: string) =>
  value.replace(
    /[&<>'"]/g,
    (character) =>
      ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' })[character]!,
  );

export const onRequest = async ({ request, env }: Context) => {
  if (request.method !== 'POST') {
    return json({ success: false, message: 'Yalnızca POST isteği kabul edilir.' }, 405);
  }

  const contentType = request.headers.get('content-type')?.toLowerCase() ?? '';
  if (!contentType.startsWith('application/json')) {
    return json({ success: false, message: 'İstek biçimi desteklenmiyor.' }, 415);
  }

  const origin = request.headers.get('origin');
  if (origin && origin !== new URL(request.url).origin) {
    return json({ success: false, message: 'İstek kaynağı kabul edilmedi.' }, 403);
  }

  const declaredLength = Number(request.headers.get('content-length') ?? 0);
  if (Number.isFinite(declaredLength) && declaredLength > 16_384) {
    return json({ success: false, message: 'Gönderilen form verisi çok büyük.' }, 413);
  }

  const testMode =
    env.CONTACT_FORM_TEST_MODE === 'true' && env.CONTACT_FORM_ENVIRONMENT === 'development';
  const mailConfigured = Boolean(
    env.RESEND_API_KEY && env.CONTACT_FROM_EMAIL && env.CONTACT_TO_EMAIL,
  );

  if (!mailConfigured && !testMode) {
    return json(
      {
        success: false,
        message:
          'İletişim formu şu anda aktif değildir. Lütfen WhatsApp, telefon veya e-posta üzerinden iletişime geçin.',
      },
      503,
    );
  }

  let data: Record<string, unknown>;
  try {
    const body = await request.text();
    if (new TextEncoder().encode(body).byteLength > 16_384) {
      return json({ success: false, message: 'Gönderilen form verisi çok büyük.' }, 413);
    }
    const parsed: unknown = JSON.parse(body);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return json({ success: false, message: 'Gönderilen form verisi geçersiz.' }, 400);
    }
    data = parsed as Record<string, unknown>;
  } catch {
    return json({ success: false, message: 'Gönderilen form verisi geçersiz.' }, 400);
  }

  const text = (key: string) => (typeof data[key] === 'string' ? (data[key] as string).trim() : '');
  const name = text('name');
  const company = text('company');
  const phone = text('phone');
  const email = text('email');
  const service = text('service');
  const message = text('message');
  const website = text('website');

  if (website) {
    return json({ success: false, message: 'Gönderim kabul edilmedi.' }, 400);
  }

  if (!name || !phone || !email || !message || data.consent !== true) {
    return json({ success: false, message: 'Zorunlu alanları ve KVKK onayını kontrol edin.' }, 400);
  }
  if (
    name.length > 100 ||
    company.length > 120 ||
    phone.length > 20 ||
    email.length > 160 ||
    service.length > 100 ||
    message.length > 3000
  ) {
    return json({ success: false, message: 'Alanlardan biri izin verilen uzunluğu aşıyor.' }, 400);
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return json({ success: false, message: 'Geçerli bir e-posta adresi girin.' }, 400);
  }
  if ([name, company, phone, email, service].some((value) => /[\r\n]/.test(value))) {
    return json({ success: false, message: 'Alanlardan biri geçersiz karakter içeriyor.' }, 400);
  }

  if (testMode) {
    return json({
      success: true,
      message: 'Test modu: Form doğrulandı, e-posta gönderilmedi.',
    });
  }

  const sentAt = new Date().toLocaleString('tr-TR', { timeZone: 'Europe/Istanbul' });
  const rows = [
    ['Ad Soyad', name],
    ['Firma Adı', company || 'Belirtilmedi'],
    ['Telefon', phone],
    ['E-posta', email],
    ['İlgilenilen Hizmet', service || 'Belirtilmedi'],
    ['Mesaj', message],
    ['Gönderim Tarihi', `${sentAt} (Europe/Istanbul)`],
  ];
  const html = `<!doctype html><html lang="tr"><body style="font-family:Arial,sans-serif;color:#0f172a"><h1 style="font-size:20px">DincerTech iletişim formu</h1><table style="border-collapse:collapse;width:100%;max-width:720px">${rows
    .map(
      ([label, value]) =>
        `<tr><th style="padding:10px;border:1px solid #cbd5e1;text-align:left;vertical-align:top">${escapeHtml(label)}</th><td style="padding:10px;border:1px solid #cbd5e1;white-space:pre-wrap">${escapeHtml(value)}</td></tr>`,
    )
    .join('')}</table></body></html>`;

  let resendResponse: Response;
  try {
    resendResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: env.CONTACT_FROM_EMAIL,
        to: [env.CONTACT_TO_EMAIL],
        reply_to: email,
        subject: `DincerTech iletişim formu: ${service || 'Genel talep'}`,
        html,
      }),
    });
  } catch {
    return json(
      {
        success: false,
        message: 'Mesaj gönderilemedi. Lütfen kısa süre sonra tekrar deneyin.',
      },
      502,
    );
  }

  if (!resendResponse.ok) {
    return json(
      {
        success: false,
        message: 'E-posta servisi mesajı kabul etmedi. Lütfen telefonla bize ulaşın.',
      },
      502,
    );
  }

  return json({
    success: true,
    message: 'Mesajınız başarıyla gönderildi. En kısa sürede sizinle iletişime geçeceğiz.',
  });
};

/** Aviso de deploy para el equipo de Mi Tiendita. Usa el mismo diseño que los demás correos. */
const { renderMachote, dataBox, paragraph } = require('./mail-templates');
const { escapeHtml } = require('./html');

const STATUS = {
  success: {
    subject: 'Mi Tiendita · Deploy listo',
    title: 'Mi Tiendita ya está publicada',
    lead: 'El cambio ya está en línea. Revisa que la caja y los cobros funcionen como esperas.',
  },
  cancelled: {
    subject: 'Mi Tiendita · Deploy cancelado',
    title: 'El deploy se canceló',
    lead: 'El cambio no se publicó y sigue en línea la versión anterior.',
  },
  failure: {
    subject: 'Mi Tiendita · Deploy falló',
    title: 'El deploy falló',
    lead: 'El cambio no se publicó y sigue en línea la versión anterior. Abre el registro para ver qué pasó.',
  },
};

function button(url, label, main) {
  if (!url) return '';
  const look = main ? 'background:#1b2227;color:#ffffff' : 'background:#e3e7ea;color:#1b2227';
  return `<a href="${escapeHtml(url)}" style="display:inline-block;margin:0 8px 8px 0;padding:14px 22px;border-radius:8px;${look};text-decoration:none;font-weight:700;font-size:15px">${label}</a>`;
}

function deployStatusEmail(input = {}) {
  const ok = input.result === 'success';
  const status = STATUS[input.result] || STATUS.failure;
  const rows = [
    { label: 'Cambio', value: (input.message || '').trim().split('\n')[0] || '(sin mensaje)' },
    { label: 'Versión', value: String(input.sha || '').slice(0, 7) },
    { label: 'Lo subió', value: input.author || input.pusher },
    { label: 'Fecha', value: input.when },
  ];
  const site = input.prodUrl || 'https://www.mitiendita.software/';
  return {
    subject: status.subject,
    html: renderMachote({
      title: status.title,
      alert: !ok,
      body: [
        paragraph(status.lead),
        dataBox(rows),
        ok ? button(site, 'Abrir Mi Tiendita', true) : '',
        button(input.runUrl, 'Ver el registro', !ok),
      ].join(''),
      footerNote: 'Aviso automático para el equipo de Mi Tiendita.',
    }),
    text: [
      status.title,
      '',
      status.lead,
      '',
      ...rows.filter((r) => r.value).map((r) => `${r.label}: ${r.value}`),
      '',
      ok ? `Sitio: ${site}` : '',
      input.runUrl ? `Registro: ${input.runUrl}` : '',
    ].join('\n'),
  };
}

module.exports = { deployStatusEmail };

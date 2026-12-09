// Manda un "toque" push al celular. El celular arma el regaño con tus datos.
const wp = require('web-push');
const { VAPID_PUBLIC, VAPID_PRIVATE, PUSH_SUBSCRIPTION } = process.env;
if (!VAPID_PUBLIC || !VAPID_PRIVATE || !PUSH_SUBSCRIPTION) {
  console.error('Faltan secretos: VAPID_PUBLIC, VAPID_PRIVATE o PUSH_SUBSCRIPTION');
  process.exit(1);
}
wp.setVapidDetails('mailto:winterarc@example.com', VAPID_PUBLIC, VAPID_PRIVATE);
const subs = [].concat(JSON.parse(PUSH_SUBSCRIPTION)); // uno o varios celulares
Promise.all(subs.map(s =>
  wp.sendNotification(s, JSON.stringify({ t: Date.now() }), { TTL: 3600, urgency: 'high' })
    .then(() => console.log('Regaño enviado ✓'))
    .catch(e => {
      console.error('Error', e.statusCode, e.body);
      if (e.statusCode === 404 || e.statusCode === 410)
        console.error('La suscripción venció: activa de nuevo las notificaciones en la app y actualiza PUSH_SUBSCRIPTION.');
      process.exitCode = 1;
    })
));

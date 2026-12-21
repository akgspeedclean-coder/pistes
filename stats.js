// Statistiques gratuites avec GoatCounter (sans cookies, sans données personnelles).
// 1. Crée un compte gratuit sur https://www.goatcounter.com/signup
// 2. Remplace '' ci-dessous par ton code (ex. 'pistes' si ton tableau de bord est pistes.goatcounter.com)
var GOATCOUNTER_CODE = 'akgspeedcleancoder';

if (GOATCOUNTER_CODE) {
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://gc.zgo.at/count.js';
  s.dataset.goatcounter = 'https://' + GOATCOUNTER_CODE + '.goatcounter.com/count';
  document.head.appendChild(s);
}

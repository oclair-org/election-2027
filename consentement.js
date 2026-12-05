// Mesure d'audience (Google Analytics) soumise au consentement : rien n'est chargé ni déposé
// tant que le visiteur n'a pas accepté. Le choix est mémorisé dans localStorage.
(function () {
  const ID_MESURE = 'G-ZESLT1LR4T';
  const CLE = 'consentement-mesure';
  const TEXTES = {
    fr: { texte: 'Ce site utilise Google Analytics pour mesurer son audience, uniquement avec votre accord. Aucune donnée n’est transmise tant que vous n’avez pas choisi.', oui: 'Accepter', non: 'Refuser', titre: 'Mesure d’audience', gerer: 'Cookies' },
    en: { texte: 'This site uses Google Analytics to measure its audience, only with your consent. Nothing is sent until you make a choice.', oui: 'Accept', non: 'Decline', titre: 'Audience measurement', gerer: 'Cookies' },
    es: { texte: 'Este sitio usa Google Analytics para medir su audiencia, solo con su consentimiento. No se envía nada hasta que elija.', oui: 'Aceptar', non: 'Rechazar', titre: 'Medición de audiencia', gerer: 'Cookies' },
    de: { texte: 'Diese Website nutzt Google Analytics zur Reichweitenmessung, nur mit Ihrer Einwilligung. Vor Ihrer Entscheidung werden keine Daten übertragen.', oui: 'Akzeptieren', non: 'Ablehnen', titre: 'Reichweitenmessung', gerer: 'Cookies' },
  };

  function lire() { try { return localStorage.getItem(CLE); } catch { return null; } }
  function ecrire(v) { try { localStorage.setItem(CLE, v); } catch { /* stockage indisponible */ } }

  function langue() {
    if (window.I18N) return window.I18N.langueCourante();
    const c = String((navigator.language || 'fr')).slice(0, 2).toLowerCase();
    return TEXTES[c] ? c : 'fr';
  }

  let charge = false;
  function chargerAnalytics() {
    if (charge) return;
    charge = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', ID_MESURE, { anonymize_ip: true });
    const s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID_MESURE;
    document.head.appendChild(s);
  }

  function retirer() { const b = document.getElementById('bandeau-rgpd'); if (b) b.remove(); }

  function bandeau() {
    retirer();
    const T = TEXTES[langue()] || TEXTES.fr;
    const b = document.createElement('div');
    b.id = 'bandeau-rgpd';
    b.setAttribute('role', 'dialog');
    b.setAttribute('aria-label', T.titre);
    const p = document.createElement('p');
    p.textContent = T.texte;
    const boutons = document.createElement('div');
    const non = document.createElement('button');
    non.type = 'button'; non.textContent = T.non;
    const oui = document.createElement('button');
    oui.type = 'button'; oui.textContent = T.oui; oui.className = 'principal';
    non.addEventListener('click', () => { ecrire('non'); retirer(); });
    oui.addEventListener('click', () => { ecrire('oui'); retirer(); chargerAnalytics(); });
    boutons.append(non, oui);
    b.append(p, boutons);
    document.body.appendChild(b);
    oui.focus({ preventScroll: true });
  }

  // Lien discret pour revenir sur son choix.
  function lienGerer() {
    const T = TEXTES[langue()] || TEXTES.fr;
    const a = document.createElement('button');
    a.type = 'button'; a.id = 'gerer-cookies'; a.textContent = T.gerer;
    a.addEventListener('click', bandeau);
    document.body.appendChild(a);
  }

  function demarrer() {
    lienGerer();
    const choix = lire();
    if (choix === 'oui') chargerAnalytics();
    else if (choix !== 'non') bandeau();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', demarrer);
  else demarrer();
})();

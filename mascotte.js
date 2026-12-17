/* Polpi, la mascotte: un polpo disegnato a codice (SVG), originale.
   Uso: polpi("ciao", 120) restituisce il disegno nell'umore richiesto. */
function polpi(umore = "ciao", lato = 120) {
  const occhioAperto = (x, dx = 0, dy = 0) =>
    `<ellipse cx="${x}" cy="55" rx="10" ry="12" fill="#fff"/>
     <circle cx="${x + dx}" cy="${56 + dy}" r="6" fill="#231c45"/>
     <circle cx="${x + dx + 2}" cy="${53 + dy}" r="2.2" fill="#fff"/>`;
  const occhioContento = (x) => `<path d="M${x - 8} 57q8-11 16 0" class="tratto"/>`;
  const occhioChiuso = (x) => `<path d="M${x - 8} 55q8 7 16 0" class="tratto"/>`;

  let occhi = occhioAperto(46) + occhioAperto(74);
  let bocca = `<path d="M51 72q9 9 18 0" class="tratto"/>`;
  let extra = "";
  // Il tentacolo destro cambia posizione: saluta, pensa, esulta
  let braccioSu = `<path d="M92 72q20-2 19-24q-1-8-8-6" class="tentacolo"/>`;
  let braccioGiu = `<path d="M88 76q18 8 17 22q-2 9-11 6" class="tentacolo"/>`;
  let destro = braccioGiu;
  let sinistro = `<path d="M32 76q-18 8-17 22q2 9 11 6" class="tentacolo"/>`;

  if (umore === "ciao") {
    destro = `<g class="saluta">${braccioSu}</g>`;
  } else if (umore === "festa") {
    occhi = occhioContento(46) + occhioContento(74);
    bocca = `<path d="M49 69q11 18 22 0z" fill="#7a1f3d"/><path d="M55 76q5-3 10 0q-5 5-10 0z" fill="#ff9db0"/>`;
    destro = braccioSu;
    sinistro = `<path d="M28 72q-20-2-19-24q1-8 8-6" class="tentacolo"/>`;
    extra = `<path d="M60 2l13 24H47z" fill="#ffc53d"/><circle cx="60" cy="3" r="4" fill="#5b4bdb"/>
      <path d="M53 15l14 0M50 21l20 0" stroke="#5b4bdb" stroke-width="3"/>`;
  } else if (umore === "pensa") {
    occhi = occhioAperto(46, 3, -4) + occhioAperto(74, 3, -4);
    bocca = `<path d="M54 74h12" class="tratto"/>`;
    destro = `<path d="M90 80q10 14-10 14q-12-1-10-12" class="tentacolo"/>`;
    extra = `<text x="96" y="26" font-size="26" font-weight="800" fill="#5b4bdb">?</text>`;
  } else if (umore === "forza") {
    bocca = `<path d="M50 70q10 10 20 0z" fill="#7a1f3d"/>`;
    extra = `<path d="M26 37q34-13 68 0" stroke="#5b4bdb" stroke-width="7" fill="none" stroke-linecap="round"/>
      <path d="M93 37l14-4M93 39l11 8" stroke="#5b4bdb" stroke-width="4" stroke-linecap="round"/>
      <path d="M36 40l14 4M84 40l-14 4" class="tratto"/>`;
    destro = braccioSu;
  } else if (umore === "oh") {
    bocca = `<ellipse cx="60" cy="75" rx="5" ry="6" fill="#7a1f3d"/>`;
    extra = `<path d="M37 37l15 5M83 37l-15 5" class="tratto"/>
      <path d="M93 40q7 10 0 13q-7-3 0-13z" fill="#7cc7ff"/>`;
  } else if (umore === "dorme") {
    occhi = occhioChiuso(46) + occhioChiuso(74);
    bocca = `<ellipse cx="60" cy="74" rx="4" ry="4" fill="#7a1f3d"/>`;
    extra = `<g class="zzz" fill="#5b4bdb" font-weight="800"><text x="92" y="30" font-size="16">z</text><text x="103" y="17" font-size="22">Z</text></g>`;
  }

  return `<svg class="polpi ${umore}" width="${lato}" height="${lato}" viewBox="0 0 120 120" role="img" aria-label="Polpi la mascotte">
    ${sinistro}
    <path d="M44 86q-4 14-14 22q-8 5-10-3" class="tentacolo"/>
    <path d="M55 90q1 14-4 22q-5 7-10 2" class="tentacolo"/>
    <path d="M65 90q-1 14 4 22q5 7 10 2" class="tentacolo"/>
    <path d="M76 86q4 14 14 22q8 5 10-3" class="tentacolo"/>
    ${destro}
    <path d="M60 16c-24 0-37 18-37 40c0 24 16 37 37 37s37-13 37-37c0-22-13-40-37-40z" fill="#ff7d6e"/>
    <ellipse cx="42" cy="31" rx="9" ry="6" fill="#ffb0a4" transform="rotate(-35 42 31)"/>
    <text x="60" y="36" text-anchor="middle" font-size="17" font-weight="800" fill="#fff" opacity=".85">π</text>
    <circle cx="35" cy="70" r="6" fill="#ff5d76" opacity=".55"/>
    <circle cx="85" cy="70" r="6" fill="#ff5d76" opacity=".55"/>
    ${occhi}${bocca}${extra}
  </svg>`;
}

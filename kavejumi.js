// Bibliotēkas kavējumu maksa. Autors: iepriekšējais izstrādātājs.
const DIENAS_MAKSA_CENTI = 15;
const MAX_MAKSA_CENTI = 500;

function kavetasDienas(termins, atdots) {
  return Math.max(0, atdots - termins);
}

function maksaCenti(dienas, students = false) {
  let maksa = Math.min(dienas * DIENAS_MAKSA_CENTI, MAX_MAKSA_CENTI);
  if (students) {
    maksa = Math.floor(maksa / 2);
  }
  return maksa;
}

function nedelasDiena(diena, pirmaDiena = 3) {
  return ((pirmaDiena + diena - 1) % 7 + 7) % 7;
}

function kavetasDarbaDienas(termins, atdots, pirmaDiena = 3, svetki = []) {
  if (atdots <= termins) {
    return 0;
  }

  const svetkuDienas = new Set(svetki);
  let skaits = 0;

  for (let diena = termins + 1; diena <= atdots; diena++) {
    if (nedelasDiena(diena, pirmaDiena) === 6) {
      continue;
    }
    if (svetkuDienas.has(diena)) {
      continue;
    }
    skaits++;
  }

  return skaits;
}

function topKavetaji(maksas) {
  return [...maksas].sort((a, b) => b - a).slice(0, 3);
}

function formatetEur(centi) {
  const summa = Math.abs(centi);
  const eiro = Math.floor(summa / 100);
  const c = String(summa % 100).padStart(2, "0");
  return `${centi < 0 ? "-" : ""}${eiro},${c} €`;
}

function kopsavilkums(maksas) {
  if (!maksas || maksas.length === 0) {
    return "Nav kavējumu";
  }
  const kopa = maksas.reduce((a, b) => a + b, 0);
  return `${maksas.length} kavējumi, kopā ${formatetEur(kopa)}`;
}

module.exports = { kavetasDienas, kavetasDarbaDienas, maksaCenti, nedelasDiena, topKavetaji, formatetEur, kopsavilkums };

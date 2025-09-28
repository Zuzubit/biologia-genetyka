function calculateChildTraits() {
  const traits = ['eye', 'hair', 'skin'];
  const results = { eye: '', hair: '', skin: '' };
  traits.forEach(trait => {
    const p1 = document.getElementById(`parent1-${trait}`).value;
    const p2 = document.getElementById(`parent2-${trait}`).value;
    results[trait] = calculateProbability(trait, p1, p2);
  });
  document.getElementById("result").innerText = results.eye + "\n" + results.hair + "\n" + results.skin;
}
function calculateProbability(trait, p1, p2) {
  const dominantTraits = { eye: "brązowe", hair: "ciemne", skin: "ciemna" };
  const traitNames = { eye: "👁️ Kolor oczu", hair: "💇 Kolor włosów", skin: "👤 Kolor skóry" };
  if (p1 === p2) {
    return `${traitNames[trait]}: 90% ${p1}, 10% inne`;
  }
  if (p1 === dominantTraits[trait] || p2 === dominantTraits[trait]) {
    return `${traitNames[trait]}: 70% ${dominantTraits[trait]}, 30% ${p1 === dominantTraits[trait] ? p2 : p1}`;
  }
  return `${traitNames[trait]}: 50% ${p1}, 50% ${p2}`;
}
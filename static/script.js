function calculateChildTraits() {
  const traits = ['eye', 'hair', 'skin'];
  const results = {};
  traits.forEach(trait => {
    const p1 = document.getElementById(`parent1-${trait}`).value;
    const p2 = document.getElementById(`parent2-${trait}`).value;
    results[trait] = calculateProbability(trait, p1, p2);
  });

  const sex = Math.random() < 0.5 ? 'f' : 'm'; // płeć 50/50

  document.getElementById("result").innerText =
    `Prawdopodobieństwo cech dziecka:
` +
    `Oczy: ${results.eye}%
` +
    `Włosy: ${results.hair}%
` +
    `Skóra: ${results.skin}%
` +
    `Płeć: ${sex === 'f' ? 'Dziewczynka' : 'Chłopiec'}`;

  showChildImage(results, sex);
}

function calculateProbability(trait, p1, p2) {
  // Dominujące cechy:
  const dominantTraits = {
    eye: "brazowe",
    hair: "ciemne",
    skin: "ciemna"
  };

  // Możliwe cechy z procentami:
  // Upraszczam: jeśli oba rodzice mają tą samą cechę, 90% dziecko ma tę cechę
  // Jeśli jeden z nich ma cechę dominującą, dziecko ma 70% szans na cechę dominującą
  // Inaczej 50/50

  if (p1 === p2) {
    return `90% ${p1}, 10% inne`;
  }
  if (p1 === dominantTraits[trait] || p2 === dominantTraits[trait]) {
    const dom = dominantTraits[trait];
    const other = p1 === dom ? p2 : p1;
    return `70% ${dom}, 30% ${other}`;
  }
  return `50% ${p1}, 50% ${p2}`;
}

function showChildImage(traits, sex) {
  const container = document.getElementById("child-image");
  container.innerHTML = ""; // wyczyść poprzednie obrazki

  // Kolejność warstw:
  // 1. baza
  // 2. skóra
  // 3. oczy
  // 4. włosy (w zależności od płci, długość włosów)

  // Mapowanie nazw do plików
  const baseImg = "base.png";
  const skinMap = {
    "ciemna": "skin_ciemna.png",
    "srednia": "skin_srednia.png",
    "jasna": "skin_jasna.png"
  };
  const eyeMap = {
    "brazowe": "eye_brazowe.png",
    "niebieskie": "eye_niebieskie.png",
    "zielone": "eye_zielone.png"
  };
  const hairMap = {
    "ciemne": `hair_ciemne_${sex}.png`,
    "blond": `hair_blond_${sex}.png`,
    "rude": `hair_rude_${sex}.png`
  };

  // Dodaj obrazki w kolejności (baza + cechy)
  const addImage = (src) => {
    const img = document.createElement("img");
    img.src = `/static/images/${src}`;
    container.appendChild(img);
  };

  addImage(baseImg);
  addImage(skinMap[getTraitValue(traits.skin)]);
  addImage(eyeMap[getTraitValue(traits.eye)]);
  addImage(hairMap[getTraitValue(traits.hair)]);
}

// Pomocnik wyciągający główną wartość cechy z tekstu typu "70% ciemne, 30% blond"
function getTraitValue(text) {
  // Zakładamy, że pierwsze słowo po % to cecha dominująca
  const regex = /(?:\d+% )?([a-ząćęłńóśźż]+)/i;
  const match = text.match(regex);
  return match ? match[1].toLowerCase() : text.toLowerCase();
}
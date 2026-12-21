const rotatingPhrase = document.querySelector(".rotating-phrase");
const yearLabel = document.querySelector("#current-year");

if (yearLabel) {
  yearLabel.textContent = new Date().getFullYear();
}

if (rotatingPhrase) {
  const phrases = [
    "thoughtful digital experiences",
    "useful little details",
    "things that feel different",
  ];
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!prefersReducedMotion) {
    let phraseIndex = 0;
    let characterIndex = phrases[0].length;
    let deleting = true;

    const typeNextCharacter = () => {
      const phrase = phrases[phraseIndex];

      if (deleting) {
        characterIndex -= 1;
        rotatingPhrase.textContent = phrase.slice(0, characterIndex);

        if (characterIndex === 0) {
          deleting = false;
          phraseIndex = (phraseIndex + 1) % phrases.length;
          window.setTimeout(typeNextCharacter, 350);
          return;
        }
      } else {
        const nextPhrase = phrases[phraseIndex];
        characterIndex += 1;
        rotatingPhrase.textContent = nextPhrase.slice(0, characterIndex);

        if (characterIndex === nextPhrase.length) {
          deleting = true;
          window.setTimeout(typeNextCharacter, 1800);
          return;
        }
      }

      window.setTimeout(typeNextCharacter, deleting ? 32 : 48);
    };

    window.setTimeout(typeNextCharacter, 1800);
  }
}

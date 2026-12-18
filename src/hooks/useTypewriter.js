import { useEffect, useState } from "react";

export function useTypewriter(words, { typeSpeed = 90, deleteSpeed = 60, pauseMs = 900 } = {}) {
  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = words[wordIndex] ?? "";
    setText(currentWord.slice(0, charIndex));

    let delay = pauseMs;
    if (!isDeleting && charIndex < currentWord.length) {
      delay = typeSpeed;
    } else if (isDeleting && charIndex > 0) {
      delay = deleteSpeed;
    }

    const timer = setTimeout(() => {
      if (!isDeleting && charIndex < currentWord.length) {
        setCharIndex((prev) => prev + 1);
      } else if (isDeleting && charIndex > 0) {
        setCharIndex((prev) => prev - 1);
      } else {
        setIsDeleting((prev) => !prev);
        if (isDeleting) {
          setWordIndex((prev) => (prev + 1) % words.length);
        }
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [words, wordIndex, charIndex, isDeleting, typeSpeed, deleteSpeed, pauseMs]);

  return text;
}

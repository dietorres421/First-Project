// Count-up animation for stats
const nums = document.querySelectorAll(".num");
const animateNum = (el) => {
  const target = parseInt(el.dataset.target, 10);
  const suffix = el.dataset.suffix === "k" ? "k+" : el.dataset.suffix === "d" ? "" : "+";
  const duration = 1200;
  const start = performance.now();
  const step = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(eased * target) + suffix;
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
};

const statObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      animateNum(entry.target);
      statObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

nums.forEach((n) => statObserver.observe(n));

// Boston accent translator
const slangMap = [
  [/\bcar\b/gi, "cah"],
  [/\bcars\b/gi, "cahs"],
  [/\bpark\b/gi, "pahk"],
  [/\bparking\b/gi, "pahking"],
  [/\byard\b/gi, "yahd"],
  [/\bharvard\b/gi, "Havahd"],
  [/\bidea\b/gi, "idear"],
  [/\bwater\b/gi, "wattah"],
  [/\bsoda\b/gi, "tonic"],
  [/\bsub sandwich\b/gi, "spuckie"],
  [/\bsub\b/gi, "spuckie"],
  [/\bwater fountain\b/gi, "bubblah"],
  [/\bdrinking fountain\b/gi, "bubblah"],
  [/\bliquor store\b/gi, "packie"],
  [/\bfar\b/gi, "fah"],
  [/\bbeer\b/gi, "beeah"],
  [/\bawesome\b/gi, "wicked pissah"],
  [/\bvery\b/gi, "wicked"],
  [/\breally\b/gi, "wicked"],
  [/\bfriend\b/gi, "kid"],
  [/\bhouse\b/gi, "hoos"],
  [/\bthere\b/gi, "theyah"],
  [/\bhere\b/gi, "heeyah"],
  [/\bmoney\b/gi, "papah"],
  [/\bstairs\b/gi, "stayahs"],
];

const input = document.getElementById("input-text");
const output = document.getElementById("output-text");
const translateBtn = document.getElementById("translate-btn");

const translate = () => {
  const raw = input.value.trim();
  if (!raw) {
    output.textContent = "Type something first, we can't read minds heeyah.";
    return;
  }
  let result = raw;
  slangMap.forEach(([pattern, replacement]) => {
    result = result.replace(pattern, replacement);
  });
  // drop trailing "r" sound flavor + add a signature closer
  output.textContent = `"${result}" — wicked good, right?`;
};

translateBtn.addEventListener("click", translate);
input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") translate();
});

// Quiz
const quizOpts = document.querySelectorAll(".quiz-opt");
const quizFeedback = document.getElementById("quiz-feedback");
let answered = false;

quizOpts.forEach((btn) => {
  btn.addEventListener("click", () => {
    if (answered) return;
    answered = true;
    const correct = btn.dataset.correct === "true";
    quizOpts.forEach((b) => {
      b.disabled = true;
      if (b.dataset.correct === "true") b.classList.add("correct");
      else if (b === btn) b.classList.add("wrong");
    });
    quizFeedback.textContent = correct
      ? "Nailed it. You're basically a local already. 🎉"
      : "Nice try — 'regular' means cream and sugar around here. You'll learn fast. ☕";
  });
});

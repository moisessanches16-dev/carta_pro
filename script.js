function openLetter() {
  document.getElementById("intro").classList.add("hidden");
  document.getElementById("letter").classList.remove("hidden");

  const message = `
Hola muñeca...

No sé cómo explicarlo bien.

Pero quería hacer algo diferente contigo.

No eres una persona cualquiera.

Eres alguien que vale la pena recordar

Y por cual yo quiero hacerla feliz.

Espero te guste. Me encantas nena.
  `;

  typeWriter("text", message, 40, () => {
    document.getElementById("final").classList.remove("hidden");
  });
}

function typeWriter(id, text, speed, callback) {
  let i = 0;
  const el = document.getElementById(id);
  el.innerHTML = "";

  const interval = setInterval(() => {
    el.innerHTML += text[i] === "\n" ? "<br>" : text[i];
    i++;

    if (i >= text.length) {
      clearInterval(interval);
      if (callback) callback();
    }
  }, speed);
}
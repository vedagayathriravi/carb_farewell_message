const cardsEl = document.getElementById("memory-cards");
const cardTpl = document.getElementById("card-template");
const cat = document.getElementById("cat");

const memories = [
  [
    "A Letter of Thanks",
    `Hi everyone,

I just wanted to say this before I leave.

Beth, you are really a pillar for this team. Like seriously, HOW do you manage everything so smoothly? It’s honestly inspiring and I really want to be like you someday. Also, whenever you say you got cookies, my brain is gonna be like "wow... I am not there at the right time"

Connor, you have SO much patience (idk how) and you’re always ready to work. I’m really glad I got to be your student assistant. Working with you motivated me a lot, especially seeing how you balance Computer Science and Engineering like it’s nothing. Big kudos to you.

Jason, I know managing everything along with student assistants is NOT easy at all, but you handle it in such a calm and practical way. You’re someone who sees life in a very real and grounded way, and that honestly helped me a lot. Really grateful for all the work that you are doing. You’re the best.

Yi, it was really nice working with you. I learned a lot just by seeing how you handle things and I really enjoyed working with you.

Dania, Miles, Tony, Eric, Kiana, even though I didn’t get much time to work with you all, I’m really happy to be part of the same team and I hope we get to work together more sometime.

I didn’t really get the chance to talk or work with everyone properly, which I honestly wish I did. I wanted to do more hybrid and connect more with all of you, but my studies and lab instructing didn’t really allow me.

To all my co student assistants who were always there, THANK YOU so much for helping me whenever I needed something. It really means a lot.

Diana, Priya, Changxin, I did get to interact with you all, especially Diana. She is always curious to learn, and I really admire that. It was really nice working and interacting with you guys.

Fahim, Abid, Dennis, I didn’t really get to interact much with you all, but I’m still really glad to be part of the same team and I hope we get to connect more in the future.

I joined CARB with a really positive and happy feeling, like I was part of something meaningful, and now leaving... it honestly feels really heavy. I don’t want to leave, but because of UEI policies I have to.

I really hope I can come back and join you all again soon if everything goes well.

Thank you all for being such an important part of my life, even if I didn’t know everyone closely. My family is far away, so I kept myself busy with work to not miss them... but now leaving CARB feels like leaving another family.

PS: I would NEVER be able to say all this in person... introvert problems.

Thank you,
Veda`,
  ],
];

if (memories.length === 1) {
  cardsEl.classList.add("single");
}

function typeWriter(el, text, { speed = 14 } = {}) {
  return new Promise((resolve) => {
    let i = 0;
    el.classList.add("typing");
    el.textContent = "";

    function step() {
      i += 1;
      el.textContent = text.slice(0, i);

      if (i >= text.length) {
        el.textContent = text;
        el.classList.remove("typing");
        resolve();
        return;
      }

      setTimeout(step, speed);
    }

    setTimeout(step, speed);
  });
}

async function render() {
  for (let idx = 0; idx < memories.length; idx++) {
    const [title, text] = memories[idx];
    const card = cardTpl.content.cloneNode(true);
    const article = card.querySelector(".card");
    const p = card.querySelector("p");

    article.style.animationDelay = `${idx * 110}ms`;
    card.querySelector("h3").textContent = title;
    p.textContent = "";

    cardsEl.appendChild(card);

    // Wait for the card fade-in, then begin "pen" writing.
    const startDelay = 550 + idx * 250;
    await new Promise((r) => setTimeout(r, startDelay));
    await typeWriter(p, text, { speed: 12 });
  }
}

render();

setTimeout(() => {
  cat.classList.add("sad");
}, 4500);

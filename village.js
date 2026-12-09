// Gingerbread Village: lights, candy, snow.
(() => {
  const houses = [...document.querySelectorAll(".house")];
  const candyEl = document.getElementById("candy");
  const litEl = document.getElementById("lit");
  const bakeBtn = document.getElementById("bake");
  const tree = document.getElementById("tree");
  const toastEl = document.getElementById("toast");

  let candy = 0;
  let lit = 0;
  let baked = false;

  const toast = (msg) => {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => toastEl.classList.remove("show"), 2200);
  };

  const render = () => {
    candyEl.textContent = `🍬 ${candy}`;
    litEl.textContent = `🏠 ${lit} / ${houses.length} lit`;
    bakeBtn.disabled = lit < houses.length || baked;
    bakeBtn.textContent = baked ? "🎄 Village complete!" : "🎁 Decorate the tree";
  };

  const lightHouse = (h) => {
    if (h.classList.contains("lit")) {
      toast(`${h.dataset.name}: already glowing 🕯️`);
      return;
    }
    h.classList.add("lit");
    lit += 1;
    candy += 3;
    toast(`✨ ${h.dataset.name} is lit! +3 candy`);
    render();
  };

  houses.forEach((h) => {
    h.addEventListener("click", () => lightHouse(h));
    h.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        lightHouse(h);
      }
    });
  });

  bakeBtn.addEventListener("click", () => {
    if (baked) return;
    baked = true;
    tree.classList.add("lit");
    candy += 25;
    toast("🎄 Candy tree decorated! +25 candy. The village is complete.");
    render();
  });

  render();

  // ---- snowfall ----
  const canvas = document.getElementById("snow");
  const ctx = canvas.getContext("2d");
  const flakes = [];
  const resize = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  };
  resize();
  window.addEventListener("resize", resize);

  const makeFlake = (randomY = false) => ({
    x: Math.random() * canvas.width,
    y: randomY ? Math.random() * canvas.height : -10,
    r: 1 + Math.random() * 2.6,
    vy: 0.4 + Math.random() * 1.1,
    vx: -0.3 + Math.random() * 0.6,
    sway: Math.random() * Math.PI * 2,
  });

  for (let i = 0; i < 90; i++) flakes.push(makeFlake(true));

  const tick = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "rgba(255,255,255,0.85)";
    for (const f of flakes) {
      f.sway += 0.02;
      f.x += f.vx + Math.sin(f.sway) * 0.35;
      f.y += f.vy;
      if (f.y > canvas.height + 5 || f.x < -10 || f.x > canvas.width + 10) {
        Object.assign(f, makeFlake());
      }
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fill();
    }
    requestAnimationFrame(tick);
  };
  tick();
})();

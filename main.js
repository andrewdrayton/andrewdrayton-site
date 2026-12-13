(function () {
  // Reel: when the reel is ready, set type and id here. Until then, nothing shows.
  // type: "youtube" | "vimeo" | "file"   id: video ID, or a path like "assets/reel.mp4"
  var REEL = {
    type: "file",
    id: "assets/reel-1080.mp4",
    idSmall: "assets/reel-720.mp4",
    poster: "assets/reel-poster.png"
  };

  document.getElementById("yr").textContent = "© " + new Date().getFullYear();
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Reel section
  if (REEL.type && REEL.id) {
    var box = document.createElement("div");
    box.className = "reel";
    if (REEL.type === "file") {
      var v = document.createElement("video");
      var small = REEL.idSmall && window.innerWidth <= 760;
      v.src = small ? REEL.idSmall : REEL.id;
      v.controls = true; v.preload = "none"; v.playsInline = true;
      if (REEL.poster) v.poster = REEL.poster;
      box.appendChild(v);
    } else {
      var src = REEL.type === "youtube"
        ? "https://www.youtube-nocookie.com/embed/" + REEL.id + "?autoplay=1&rel=0"
        : "https://player.vimeo.com/video/" + REEL.id + "?autoplay=1";
      var b = document.createElement("button");
      b.className = "reel-play";
      b.setAttribute("aria-label", "Play reel");
      if (REEL.poster) b.style.backgroundImage = "url(" + REEL.poster + ")";
      b.appendChild(document.createElement("i"));
      b.addEventListener("click", function () {
        var f = document.createElement("iframe");
        f.src = src; f.allow = "autoplay; fullscreen; picture-in-picture"; f.allowFullscreen = true; f.title = "Reel";
        box.innerHTML = ""; box.appendChild(f);
      });
      box.appendChild(b);
    }
    document.getElementById("reel-slot").appendChild(box);
  }

  // Reveal on scroll
  var items = document.querySelectorAll(".chap, .stat, .body, .note, .artists, .press-list li, .mail");
  items.forEach(function (el) { el.classList.add("reveal"); });
  var io = "IntersectionObserver" in window ? new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add("in");
      var n = e.target.querySelector && e.target.querySelector(".num[data-count]");
      if (n && !reduce) countUp(n);
      io.unobserve(e.target);
    });
  }, { threshold: 0.25 }) : null;
  items.forEach(function (el) { io ? io.observe(el) : el.classList.add("in"); });

  function countUp(el) {
    var target = parseFloat(el.dataset.count);
    var pre = el.dataset.prefix || "", suf = el.dataset.suffix || "";
    var comma = el.dataset.format === "comma";
    var dec = parseInt(el.dataset.decimals || "0", 10);
    var dur = 1100, t0 = null;
    function fmt(v) {
      if (dec) return pre + v.toFixed(dec) + suf;
      v = Math.round(v);
      return pre + (comma ? v.toLocaleString("en-US") : v) + suf;
    }
    function step(t) {
      if (!t0) t0 = t;
      var p = Math.min((t - t0) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt(target * eased);
      if (p < 1) requestAnimationFrame(step); else el.textContent = fmt(target);
    }
    requestAnimationFrame(step);
  }
})();

// Shows the Mølgård sales page on okohaven.dk/molgaard-til-salg, filling the whole screen.
// Use:  <div id="molgaard"></div><script src="https://uffehsdu.github.io/molgaard-til-salg/embed.js" defer></script>
// The page sits in a full-screen frame on top of the website, so the Økohaven header, menu and
// footer are covered, and the website's theme can't change the page's look (or the other way round).
(() => {
  const me = document.currentScript || document.querySelector('script[src*="molgaard-til-salg"][src$="embed.js"]');
  const base = new URL(".", me.src).href;
  let host = document.getElementById("molgaard");
  if (!host) { host = document.createElement("div"); host.id = "molgaard"; me.parentNode.insertBefore(host, me); }
  if (host.querySelector("iframe")) return; // already loaded

  const frame = document.createElement("iframe");
  frame.src = base + (location.hash || "");           // a link like .../molgaard-til-salg/#fakta opens at that section
  frame.title = "Mølgård til salg";
  frame.allow = "fullscreen; web-share; clipboard-write";
  frame.style.cssText = "position:fixed;inset:0;width:100%;height:100%;border:0;margin:0;padding:0;" +
    "z-index:2147483000;background:#111311;display:block";
  host.appendChild(frame);

  // The website behind the frame shouldn't scroll; the page scrolls inside the frame.
  document.documentElement.style.overflow = "hidden";
  document.body.style.overflow = "hidden";
  document.documentElement.style.background = "#111311";
})();

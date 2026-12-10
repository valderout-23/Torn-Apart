TORN APART - installable web app (PWA)

WHAT YOU GET
  index.html, manifest.webmanifest, sw.js, icons/   (upload all of it, keep the layout)

HOST IT (HTTPS required for install; file:// will not work)
  Any static host works: GitHub Pages, Netlify (drag the folder onto app.netlify.com/drop), Cloudflare Pages, Vercel.
  Try it locally first:  python3 -m http.server 8000   then open http://localhost:8000  (localhost counts as secure)

INSTALL
  Android Chrome : open the URL, menu > Install app (or "Add to Home screen"). Launches fullscreen, landscape.
  iPhone/iPad    : Safari > Share > Add to Home Screen. (iOS ignores the orientation lock: rotate the phone yourself.)
  Desktop Chrome/Edge: install icon in the address bar.

FIRST RUN
  Open it once while online. The service worker then stores the game plus the Three.js, PeerJS and font files it loads
  from CDNs, so later launches work offline (online co-op/deathmatch still needs a connection).

CONTROLS
  Touch   : left side = floating move stick (push to the edge to sprint), right side drag = look,
            buttons FIRE / JUMP / AIM / NADE / POWER (super) / SWAP weapon / II pause.
            Menu > "Touch controls: Auto / On / Off". Auto shows them once you touch the screen and hides them
            while a controller is in use.
  Pad     : any standard controller (Bluetooth or USB) - same layout as before.
  Desktop : keyboard + mouse as before.

UPDATING
  Replace index.html and change VERSION in sw.js (e.g. torn-apart-v34). Installed copies pick it up on next launch.

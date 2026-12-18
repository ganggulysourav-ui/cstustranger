const { io } = require("socket.io-client");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const CODE = process.env.SECRET_CODE || "CSTU2026";
const URL = process.env.URL || "http://localhost:3000";
const mk = (n, d) => { const s = io(URL, { auth: { code: CODE, deviceId: d }, reconnection: false, forceNew: true }); s.log = []; s.onAny((ev, a) => { if (ev !== "online") s.log.push(ev); }); return s; };
let fail = 0; const ok = (c, m) => { console.log(c ? "PASS" : "FAIL", m); if (!c) fail = 1; };
(async () => {
  const A = mk("A", "aaaaaaaa-1"), B = mk("B", "bbbbbbbb-2"); await sleep(400);
  A.emit("find"); B.emit("find"); await sleep(400);
  ok(A.log.includes("matched") && B.log.includes("matched"), "duo match hoyeche");
  A.emit("message", "hello"); await sleep(300);
  ok(B.log.includes("message"), "normal message pouchhe");
  await sleep(500); A.emit("message", "www.x.com"); await sleep(400);
  ok(A.log.includes("warning"), "link dile warning");
  ok(B.log.includes("partner-left"), "partner chat theke ber");
  A.close(); B.close(); process.exit(fail);
})();

const R = {
  Sumbawa: [
    {
      n: "Samawa Rasa",
      e: "🍖",
      t: "Masakan Sumbawa",
      a: "Jl. Diponegoro",
      m: [
        "🍖|Sapi Moyo|45000",
        "🍗|Ayam Bakar Taliwang|38000",
        "🍚|Nasi Putih|6000",
        "🥛|Susu Kuda Liar Es|18000",
      ],
    },
    {
      n: "Seafood Pantai Alas",
      e: "🦐",
      t: "Seafood",
      a: "Jl. Hasanuddin",
      m: [
        "🐟|Ikan Bakar Kerapu|65000",
        "🦐|Udang Saus Padang|55000",
        "🥬|Plecing Kangkung|15000",
        "🥥|Es Kelapa Muda|12000",
      ],
    },
    {
      n: "Dapur Olat Maras",
      e: "🍲",
      t: "Rumahan",
      a: "Jl. Kartini",
      m: [
        "🍲|Sop Konro|35000",
        "🍛|Nasi Campur|28000",
        "🍢|Sate Ayam (10 tusuk)|30000",
        "🍵|Teh Tarik|10000",
      ],
    },
  ],
  Mataram: [
    {
      n: "Taliwang Rinjani",
      e: "🌶️",
      t: "Ayam Taliwang",
      a: "Jl. Pejanggik",
      m: [
        "🍗|Ayam Taliwang Utuh|75000",
        "🥬|Beberuk Terong|14000",
        "🍚|Nasi Putih|6000",
        "🧊|Es Jeruk|10000",
      ],
    },
    {
      n: "Bistro Cakra",
      e: "☕",
      t: "Kafe &amp; Bistro",
      a: "Jl. Cakranegara",
      m: [
        "🍝|Spaghetti Bolognese|42000",
        "🍔|Beef Burger|48000",
        "🍟|Kentang Goreng|22000",
        "☕|Kopi Susu Aren|20000",
      ],
    },
    {
      n: "Seafood Ampenan",
      e: "🦀",
      t: "Seafood",
      a: "Jl. Pabean, Ampenan",
      m: [
        "🦀|Kepiting Saus Tiram|120000",
        "🐟|Ikan Bakar Kakap|70000",
        "🍚|Nasi Goreng Seafood|38000",
        "🥤|Es Teh Manis|7000",
      ],
    },
  ],
  Bima: [
    {
      n: "Uta Mpa'a Bima",
      e: "🐟",
      t: "Khas Bima",
      a: "Jl. Sultan Hasanuddin",
      m: [
        "🍲|Uta Mpa'a (Ikan Asam)|40000",
        "🍚|Nasi Putih|6000",
        "🍗|Ayam Santan Bima|36000",
        "🥭|Jus Mangga|14000",
      ],
    },
    {
      n: "Kedai Doro Mbojo",
      e: "🍛",
      t: "Rumahan",
      a: "Jl. Gajah Mada",
      m: [
        "🍛|Nasi Kuning Komplit|25000",
        "🍜|Mie Kuah Pedas|22000",
        "🍢|Sate Kambing|40000",
        "🍵|Teh Hangat|6000",
      ],
    },
    {
      n: "Seafood Teluk Bima",
      e: "🦑",
      t: "Seafood",
      a: "Jl. Pelabuhan",
      m: [
        "🦑|Cumi Goreng Tepung|48000",
        "🦐|Udang Bakar Madu|58000",
        "🐟|Ikan Kuah Kuning|45000",
        "🥥|Es Kelapa Muda|12000",
      ],
    },
  ],
};

/* ---------- Konstanta & helper ---------- */
const FEE = 10000,
  TIMES = [
    "11:00",
    "12:00",
    "13:00",
    "17:00",
    "18:00",
    "19:00",
    "20:00",
    "21:00",
  ],
  TABLES = [
    { id: "A1", cap: 2, zone: "Indoor" },
    { id: "A2", cap: 2, zone: "Indoor" },
    { id: "A3", cap: 2, zone: "Indoor" },
    { id: "B1", cap: 4, zone: "Indoor" },
    { id: "B2", cap: 4, zone: "Indoor" },
    { id: "B3", cap: 4, zone: "Indoor" },
    { id: "C1", cap: 6, zone: "Indoor" },
    { id: "C2", cap: 6, zone: "Indoor" },
    { id: "D1", cap: 2, zone: "Outdoor" },
    { id: "D2", cap: 4, zone: "Outdoor" },
    { id: "D3", cap: 4, zone: "Outdoor" },
    { id: "E1", cap: 10, zone: "Outdoor" },
  ],
  NAVU = [
    ["home", "🏠", "Home"],
    ["booking", "📅", "Booking"],
    ["riwayat", "🧾", "Riwayat"],
    ["akun", "👤", "Akun"],
  ],
  NAVA = [
    ["adash", "📊", "Dashboard"],
    ["ares", "📋", "Reservasi"],
    ["ameja", "🪑", "Meja"],
    ["amenu", "🍽️", "Menu"],
    ["aset", "⚙️", "Admin"],
  ],
  ADM = NAVA.map((n) => n[0]),
  rp = (n) => "Rp " + n.toLocaleString("id-ID"),
  $ = (id) => document.getElementById(id),
  esc = (s) =>
    String(s ?? "").replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    ),
  addDays = (n) => {
    const d = new Date();
    d.setDate(d.getDate() + n);
    return new Date(d.getTime() - d.getTimezoneOffset() * 6e4)
      .toISOString()
      .slice(0, 10);
  },
  today = () => addDays(0),
  fmtDate = (d) =>
    new Date(d + "T00:00").toLocaleDateString("id-ID", {
      weekday: "short",
      day: "numeric",
      month: "short",
      year: "numeric",
    }),
  mins = (t) => +t.split(":")[0] * 60 + +t.split(":")[1],
  clash = (a, b) => Math.abs(mins(a) - mins(b)) < 120;

let tab = "home",
  city = "Mataram",
  ri = null,
  cart = {},
  f = {
    name: "",
    phone: "",
    date: "",
    time: "19:00",
    guests: 2,
    table: "",
  },
  hist = [],
  user = { name: "", phone: "", email: "" },
  theme = "auto",
  blocked = {},
  gone = {}, // menu bawaan yang dihapus admin, kunci "namaRestoran|namaMenu"
  extra = {}, // menu tambahan dari admin: { namaRestoran: [{e,n,p,img}] }
  newImg = "", // foto menu baru yang sedang dipilih admin (data URL)
  pics = {}, // foto ganti dari admin: "r|namaResto" atau "m|namaResto|namaMenu" -> data URL
  admin = null, // { c: kota, i: indeks restoran } milik admin yang sedang login
  pins = {}, // PIN per restoran, kunci "kota|indeks"
  aFilter = "all",
  aQuery = "",
  am = { date: "", time: "19:00" };
let accts = {}, // akun terdaftar: { "user:0812..." | "admin:email": {...} }
  sess = null, // id akun yang sedang masuk
  au = { mode: "masuk", role: "user" }; // tampilan halaman depan

const rk = (c, i) => c + "|" + i,
  pinOf = (c, i) => pins[rk(c, i)] || "1234",
  mine = () =>
    admin ? hist.filter((h) => h.city === admin.c && h.ri === admin.i) : [],
  myR = () => R[admin.c][admin.i],
  myName = () => R[admin.c][admin.i].n,
  mh = () => hist.filter((h) => h.uid === sess); // riwayat milik akun yang masuk

/* ---------- Penyimpanan ---------- */
const KEY = "bukbel.v1",
  OLD_KEY = "ntbmeja.v1";
function load() {
  try {
    const s = JSON.parse(
      localStorage.getItem(KEY) || localStorage.getItem(OLD_KEY) || "{}",
    );
    hist = (s.hist || []).map((h) => ({ status: "baru", ...h }));
    user = s.user || user;
    theme = s.theme || "auto";
    city = R[s.city] ? s.city : city;
    blocked = s.blocked || {};
    gone = s.gone || {};
    extra = s.extra || {};
    pins = s.pins || {};
    accts = s.accts || {};
    sess = s.sess && accts[s.sess] ? s.sess : null;
    const a = accts[sess];
    admin =
      a && a.role === "admin" && R[a.c] && R[a.c][a.i]
        ? { c: a.c, i: a.i }
        : null;
    pics = s.pics || {};
  } catch (e) {}
}
function save() {
  try {
    localStorage.setItem(
      KEY,
      JSON.stringify({
        hist,
        user,
        theme,
        city,
        blocked,
        gone,
        extra,
        admin,
        accts,
        sess,
        pins,
        pics,
      }),
    );
    return true;
  } catch (e) {
    return false;
  }
}
function applyTheme() {
  const r = document.documentElement;
  theme === "auto"
    ? r.removeAttribute("data-theme")
    : r.setAttribute("data-theme", theme);
}
function toast(t) {
  $("toast").innerHTML = `<div class="toast">${t}</div>`;
  setTimeout(() => ($("toast").innerHTML = ""), 1800);
}

const parseM = (s) => {
    const [x, y, z] = s.split("|");
    return { e: x, n: y, p: +z };
  },
  gk = (r, n) => r.n + "|" + n,
  menu = (r) =>
    r.m
      .map((s) => {
        const m = parseM(s);
        return { ...m, img: pics["m|" + gk(r, m.n)] || "" };
      })
      .filter((m) => !gone[gk(r, m.n)])
      .concat(
        (extra[r.n] || []).map((x) => ({
          e: esc(x.e),
          n: esc(x.n),
          p: x.p,
          img: x.img || "",
        })),
      ),
  slug = (s) =>
    String(s)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, ""),
  // Foto: foto/resto/<nama>.jpg atau foto/menu/<nama>.jpg. Jika file belum ada, emoji tampil.
  thumb = (kind, name, emo, cls = "", img = "") =>
    `<div class="ico ${cls}">${emo}<img src="${img || `foto/${kind}/${slug(name)}.jpg`}" alt="${esc(name)}" loading="lazy" onerror="this.remove()"></div>`;
const rimg = (r) => pics["r|" + r.n] || "";
// Logo restoran (diunggah admin); kosong jika belum ada
const lg = (r) =>
  pics["l|" + r.n]
    ? `<img class="logo" src="${pics["l|" + r.n]}" alt="Logo ${esc(r.n)}">`
    : "";
const sub = () =>
  menu(R[city][ri]).reduce((s, m, i) => s + m.p * (cart[i] || 0), 0);
const total = () => FEE + sub();
const minPrice = (r) => {
  const a = menu(r).map((m) => m.p);
  return a.length ? rp(Math.min(...a)) : "-";
};
const upcoming = (h) =>
  new Date(h.date + "T" + h.time).getTime() + 2 * 3600e3 > Date.now();
const stLabel = (h) =>
  h.status === "batal"
    ? ["Dibatalkan", "x"]
    : h.status === "hadir"
      ? ["Sedang makan", "ok"]
      : h.status === "selesai"
        ? ["Selesai", "done"]
        : upcoming(h)
          ? ["Akan datang", ""]
          : ["Terlewat", "done"];
const cityTabs = (fn) =>
  `<div class="tabs">${Object.keys(R)
    .map(
      (c) =>
        `<button class="tab ${c == city ? "on" : ""}" onclick="city='${c}';save();${fn}()">${c}</button>`,
    )
    .join("")}</div>`;

/* ---------- Meja ---------- */
const tk = (c, i, id) => c + "|" + i + "|" + id;
function tblState(c, i, id, date, time) {
  if (blocked[tk(c, i, id)]) return { s: "off" };
  const b = hist.find(
    (h) =>
      h.city === c &&
      h.ri === i &&
      h.table === id &&
      h.date === date &&
      h.status !== "batal" &&
      h.status !== "selesai" &&
      clash(h.time, time),
  );
  return b ? { s: "taken", b } : { s: "free" };
}
const legend = `<div class="lg"><span><i></i>Tersedia</span><span><i class="s"></i>Dipilih</span><span><i class="t"></i>Terisi</span><span><i class="o"></i>Nonaktif</span></div>`;
function tableMap(c, i, date, time, o = {}) {
  const zone = (z) =>
    `<div class="zone">${z}</div><div class="tbg">${TABLES.filter(
      (t) => t.zone === z,
    )
      .map((t) => {
        const st = tblState(c, i, t.id, date, time),
          small = o.guests && t.cap < o.guests,
          sel = o.sel === t.id;
        let cls = "",
          lab = t.cap + " kursi";
        if (st.s === "off") ((cls = "of"), (lab = "Nonaktif"));
        else if (st.s === "taken") ((cls = "tk"), (lab = "Terisi"));
        if (sel) cls = "sl";
        const dis = !o.admin && (st.s !== "free" || small);
        return `<button class="tb ${cls}" ${dis ? "disabled" : ""} aria-pressed="${sel}" aria-label="Meja ${t.id}, ${t.cap} kursi, ${st.s === "free" ? "tersedia" : lab}" onclick="${o.fn}('${t.id}')"><b>${t.id}</b><span>${lab}</span></button>`;
      })
      .join("")}</div>`;
  return zone("Indoor") + zone("Outdoor") + legend;
}

/* ---------- Navigasi ---------- */
const PAGES = {};
function renderNav() {
  const adm = ADM.includes(tab),
    N = adm ? NAVA : NAVU,
    pend = mine().filter((h) => h.status === "baru").length;
  $("nav").innerHTML =
    "<div>" +
    N.map(([k, i, l]) => {
      const n = k === "riwayat" ? mh().length : k === "ares" ? pend : 0;
      return `<button data-t="${k}" class="${k === tab ? "on" : ""}" ${k === tab ? 'aria-current="page"' : ""} onclick="go('${k}')"><span class="i">${i}</span>${l}${n ? `<span class="bdg">${n}</span>` : ""}</button>`;
    }).join("") +
    "</div>";
  $("hd1").innerHTML =
    '<span class="brand">BUKBEL</span>' +
    (adm ? ' <span class="badge">Admin</span>' : "");
  $("hd2").textContent = adm
    ? myName() + " · " + admin.c
    : "Booking meja & pesan makanan · Sumbawa, Mataram, Bima";
  if (adm) $("hd2").insertAdjacentHTML("afterbegin", lg(myR()));
}
function go(t) {
  if (ADM.includes(t) && !admin) t = "home";
  tab = t;
  ri = null;
  $("bar").innerHTML = "";
  renderNav();
  PAGES[t]();
  window.scrollTo(0, 0);
}
function startBooking(c, i) {
  city = c;
  save();
  go("booking");
  open_(i);
}

/* =========================================================
         SISI PELANGGAN
         ========================================================= */
function home() {
  const nm = user.name.trim().split(" ")[0],
    next = mh()
      .filter((h) => h.status === "baru" && upcoming(h))
      .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time))[0];
  $("app").innerHTML = `
<div class="hero"><p>Halo, ${esc(nm) || "Tamu"} 👋</p><h2>Mau makan di mana hari ini?</h2><button class="btn pri" onclick="go('booking')">Booking meja</button></div>
${next ? `<div class="sec"><b>Reservasi berikutnya</b></div><div class="card hc" onclick="detail('${next.code}')"><div class="top"><b>${next.e} ${esc(next.r)}, ${next.city}</b><span class="badge">Akan datang</span></div><span class="mu">${fmtDate(next.date)} · ${next.time} · ${next.guests} tamu${next.table ? " · Meja " + next.table : ""}</span><div class="row" style="margin-top:6px"><span>Kode <b>${next.code}</b></span><span class="ok">Lunas</span></div></div>` : ""}
<div class="sec"><b>Restoran di ${city}</b><button onclick="go('booking')">Lihat semua</button></div>
${cityTabs("home")}
<div class="hs">${R[city].map((r, i) => `<div class="pc" onclick="startBooking('${city}',${i})">${thumb("resto", r.n, r.e, "", rimg(r))}<h3>${lg(r)}${r.n}</h3><small class="mu">${r.t}</small><br><small class="mu">Mulai ${minPrice(r)}</small></div>`).join("")}</div>
<div class="sec"><b>Cara booking</b></div>
<div class="steps">
<div class="card"><div class="ico">🍽️</div><div><b>Pilih restoran</b><br><span class="mu">Lihat menu dan harga di tiga kota.</span></div></div>
<div class="card"><div class="ico">🪑</div><div><b>Pilih tanggal, jam, dan meja</b><br><span class="mu">Lihat meja yang masih kosong, lalu pilih yang Anda suka.</span></div></div>
<div class="card"><div class="ico">📲</div><div><b>Bayar dengan QRIS</b><br><span class="mu">Tunjukkan kode booking ke staf saat tiba.</span></div></div>
</div>
<div class="note" style="margin-top:12px">💳 Pembayaran online hanya via <b>QRIS</b>. Ingin bayar tunai? Silakan langsung ke kasir restoran.</div>`;
}

function booking() {
  ri = null;
  $("bar").innerHTML = "";
  $("app").innerHTML =
    `<h2 class="ttl">Booking meja</h2><p class="mu" style="margin:0">Pilih kota dan restoran.</p>
${cityTabs("booking")}
${R[city].map((r, i) => `<div class="card r" onclick="open_(${i})">${thumb("resto", r.n, r.e, "", rimg(r))}<div><h3>${lg(r)}${r.n}</h3><small>${r.t} · ${r.a}, ${city}</small><br><small>Mulai ${minPrice(r)} · Buka 10.00–22.00</small></div></div>`).join("")}
<div class="note">💳 Pembayaran online hanya via <b>QRIS</b>. Ingin bayar tunai? Silakan langsung ke kasir restoran.</div>`;
}
function open_(i) {
  ri = i;
  cart = {};
  f.table = "";
  const r = R[city][i];
  f.name = f.name || user.name;
  f.phone = f.phone || user.phone;
  if (!f.date || f.date < today()) f.date = today();
  $("app").innerHTML =
    `<button class="back" onclick="booking()">← Kembali ke ${city}</button>
<div class="card"><div class="r">${thumb("resto", r.n, r.e, "", rimg(r))}<div><h3>${lg(r)}${r.n}</h3><small>${r.t} · ${r.a}, ${city}</small></div></div></div>
<div class="card"><b>Detail reservasi</b><div class="grid" style="margin-top:8px">
<div><label for="fn">Nama</label><input id="fn" value="${esc(f.name)}" placeholder="Nama pemesan" oninput="f.name=this.value;upd()"></div>
<div><label for="fp">No. WhatsApp</label><input id="fp" type="tel" value="${esc(f.phone)}" placeholder="08xxxxxxxxxx" oninput="f.phone=this.value;upd()"></div>
<div><label>Tanggal</label><input type="date" min="${today()}" value="${f.date}" onchange="f.date=this.value||today();tbl();upd()"></div>
<div><label>Jam</label><select onchange="f.time=this.value;tbl();upd()">${TIMES.map((t) => `<option ${t == f.time ? "selected" : ""}>${t}</option>`).join("")}</select></div>
<div><label>Jumlah tamu</label><select onchange="f.guests=+this.value;tbl();upd()">${[1, 2, 3, 4, 5, 6, 8, 10].map((g) => `<option ${g == f.guests ? "selected" : ""}>${g}</option>`).join("")}</select></div></div>
<p class="mu" style="margin:8px 0 0">Biaya reservasi ${rp(FEE)} per meja. Meja ditahan 2 jam dari jam yang dipilih.</p></div>
<div class="card"><b>Pilih meja</b><p class="mu" id="tinfo" style="margin:2px 0 0"></p><div id="tbl"></div></div>
<div class="card"><div class="top"><b>Menu (opsional, pesan di muka)</b><button class="btn sm" onclick="gallery()">📷 Lihat foto menu</button></div><div id="mn" style="margin-top:6px"></div></div><div style="height:90px"></div>`;
  tbl();
  mn();
  upd();
}
function tbl() {
  if (ri == null) return;
  if (f.table) {
    const t = TABLES.find((x) => x.id === f.table);
    if (
      tblState(city, ri, f.table, f.date, f.time).s !== "free" ||
      t.cap < f.guests
    )
      f.table = "";
  }
  $("tbl").innerHTML = tableMap(city, ri, f.date, f.time, {
    guests: f.guests,
    sel: f.table,
    fn: "pick",
  });
  const t = TABLES.find((x) => x.id === f.table);
  $("tinfo").textContent = t
    ? `Meja ${t.id} dipilih · ${t.cap} kursi · ${t.zone}`
    : `Ketuk meja yang tersedia untuk ${f.guests} tamu.`;
}
function pick(id) {
  f.table = f.table === id ? "" : id;
  tbl();
  upd();
}
function mn() {
  $("mn").innerHTML = menu(R[city][ri])
    .map(
      (m, i) =>
        `<div class="m">${thumb("menu", m.n, m.e, "mi", m.img)}<div class="t"><b>${m.n}</b><span class="mu">${rp(m.p)}</span></div><div class="q"><button aria-label="Kurangi ${m.n}" onclick="ch(${i},-1)">−</button><span>${cart[i] || 0}</span><button aria-label="Tambah ${m.n}" onclick="ch(${i},1)">+</button></div></div>`,
    )
    .join("");
}
function gallery() {
  if (ri == null) return;
  const r = R[city][ri];
  $("ov").innerHTML =
    `<div class="ov" onclick="if(event.target===this)cl()"><div class="box" style="max-width:460px"><h3 style="margin:0">Foto menu</h3><p class="mu" style="margin:2px 0 12px">${esc(r.n)}</p><div class="gal">${menu(
      r,
    )
      .map(
        (m) =>
          `<div class="gi">${thumb("menu", m.n, m.e, "gp", m.img)}<b>${m.n}</b><span class="mu">${rp(m.p)}</span></div>`,
      )
      .join(
        "",
      )}</div><p class="mu" style="font-size:12px;margin:12px 0 0">Menu yang belum punya foto menampilkan ikon.</p><button class="back" onclick="cl()">Tutup</button></div></div>`;
}
function ch(i, d) {
  cart[i] = Math.max(0, (cart[i] || 0) + d);
  mn();
  upd();
}
function upd() {
  const valid =
      f.name.trim().length > 1 &&
      /^0\d{8,13}$/.test(f.phone.replace(/\D/g, "")) &&
      f.date,
    ok = valid && f.table,
    hint = !valid
      ? "Isi nama &amp; nomor WhatsApp yang valid dulu."
      : !f.table
        ? "Pilih meja dulu."
        : "";
  $("bar").innerHTML =
    `<div class="bar"><div><div class="row" style="margin:0 0 8px"><span>Total${f.table ? " · Meja " + f.table : ""}</span><b>${rp(total())}</b></div><button class="btn pri" ${ok ? "" : "disabled"} onclick="pay()">Bayar dengan QRIS</button>${hint ? `<p class="mu" style="margin:6px 0 0;font-size:12px;text-align:center">${hint}</p>` : ""}</div></div>`;
}

/* ---------- QRIS (simulasi) ---------- */
function qr(seed, size = 200) {
  let s = 0;
  for (const c of seed) s = (s * 31 + c.charCodeAt(0)) >>> 0;
  const N = 25,
    rnd = () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296;
  let o = "";
  const fin = (x, y) =>
    (x < 8 && y < 8) || (x > N - 9 && y < 8) || (x < 8 && y > N - 9);
  for (let y = 0; y < N; y++)
    for (let x = 0; x < N; x++) {
      let on;
      if (fin(x, y)) {
        const a = x < 8 ? x : x - (N - 8),
          b = y < 8 ? y : y - (N - 8);
        on =
          a == 7 || b == 7
            ? false
            : a == 0 ||
              a == 6 ||
              b == 0 ||
              b == 6 ||
              (a >= 2 && a <= 4 && b >= 2 && b <= 4);
      } else on = rnd() > 0.5;
      if (on) o += `<rect x="${x}" y="${y}" width="1" height="1"/>`;
    }
  return `<svg viewBox="-1 -1 27 27" width="${size}" height="${size}" fill="#000">${o}</svg>`;
}
let tm;
function pay() {
  const code = "BKB" + Math.random().toString(36).slice(2, 7).toUpperCase(),
    r = R[city][ri];
  let left = 600;
  const items = menu(r)
    .map((m, i) =>
      cart[i]
        ? `<div class="row"><span>${cart[i]}× ${m.n}</span><span>${rp(m.p * cart[i])}</span></div>`
        : "",
    )
    .join("");
  $("ov").innerHTML =
    `<div class="ov"><div class="box"><h3 style="margin:0">Bayar via QRIS</h3><p class="mu" style="margin:2px 0 10px">Scan dengan GoPay, OVO, DANA, ShopeePay, m-banking, dll.</p>
<div class="qr">${qr(code + total())}</div>
<p style="margin:8px 0 0"><b style="font-size:22px">${rp(total())}</b><br><span class="mu">Kode ${code} · berlaku <span id="cd">10:00</span></span></p>
<div style="margin:12px 0"><div class="row"><span>Reservasi meja ${f.table}</span><span>${rp(FEE)}</span></div>${items}</div>
<div class="note" style="margin-bottom:10px">Demo: QR ini simulasi. Untuk produksi, sambungkan ke penyedia pembayaran QRIS resmi. Tunai? Bayar langsung di kasir.</div>
<button class="btn pri" onclick="done('${code}')">Saya sudah bayar</button><button class="back" onclick="cl()">Batal</button></div></div>`;
  clearInterval(tm);
  tm = setInterval(() => {
    left--;
    const e = $("cd");
    if (!e || left < 0) {
      clearInterval(tm);
      if (e) cl();
      return;
    }
    e.textContent =
      String(Math.floor(left / 60)).padStart(2, "0") +
      ":" +
      String(left % 60).padStart(2, "0");
  }, 1000);
}
function cl() {
  clearInterval(tm);
  $("ov").innerHTML = "";
}
function done(code) {
  clearInterval(tm);
  if (tblState(city, ri, f.table, f.date, f.time).s !== "free") {
    cl();
    f.table = "";
    tbl();
    upd();
    toast("Meja baru saja terisi. Pilih meja lain.");
    return;
  }
  const r = R[city][ri],
    items = menu(r)
      .map((m, i) => ({ n: m.n, q: cart[i] || 0, p: m.p }))
      .filter((x) => x.q),
    tb = f.table;
  hist.unshift({
    uid: sess,
    code,
    city,
    ri,
    r: r.n,
    e: r.e,
    ...f,
    table: tb,
    items,
    total: total(),
    status: "baru",
    ts: Date.now(),
  });
  f.table = "";
  save();
  $("ov").innerHTML =
    `<div class="ov"><div class="box"><div style="font-size:48px">✅</div><h3 class="ok" style="margin:0">Pembayaran berhasil</h3>
<p class="mu">Tunjukkan kode ini ke staf saat tiba.</p><div style="font:700 28px Georgia,serif;letter-spacing:2px;margin:6px 0">${code}</div>
<div class="card" style="text-align:left"><b>${r.n}, ${city}</b><br>${fmtDate(hist[0].date)} · ${hist[0].time} · ${hist[0].guests} tamu · Meja ${tb}<br>a.n. ${esc(hist[0].name)}<br><b>${rp(hist[0].total)}</b> (QRIS)</div>
<button class="btn pri" onclick="cl()">Selesai</button></div></div>`;
  $("bar").innerHTML = "";
  go("riwayat");
}

function riwayat() {
  $("bar").innerHTML = "";
  $("app").innerHTML =
    `<h2 class="ttl">Riwayat booking</h2>` +
    (mh().length
      ? `<p class="mu" style="margin:0">${mh().length} reservasi · ketuk untuk melihat kode</p>` +
        mh()
          .map((h) => {
            const [l, k] = stLabel(h);
            return `<div class="card hc" onclick="detail('${h.code}')"><div class="top"><b>${h.e} ${esc(h.r)}, ${h.city}</b><span class="badge ${k}">${l}</span></div><span class="mu">${fmtDate(h.date)} · ${h.time} · ${h.guests} tamu${h.table ? " · Meja " + h.table : ""} · a.n. ${esc(h.name)}</span><div class="row" style="margin-top:6px"><span>Kode <b>${h.code}</b></span><span class="ok">Lunas · ${rp(h.total)}</span></div></div>`;
          })
          .join("")
      : `<div class="empty"><div class="big">🧾</div><b>Belum ada reservasi</b><p>Booking pertama Anda akan muncul di sini.</p><button class="btn pri" onclick="go('booking')">Booking meja</button></div>`);
}
function detail(code) {
  const h = hist.find((x) => x.code === code);
  if (!h) return;
  const items = (h.items || [])
      .map(
        (x) =>
          `<div class="row"><span>${x.q}× ${x.n}</span><span>${rp(x.p * x.q)}</span></div>`,
      )
      .join(""),
    [l] = stLabel(h);
  $("ov").innerHTML =
    `<div class="ov" onclick="if(event.target===this)cl()"><div class="box"><h3 style="margin:0">${h.e} ${esc(h.r)}</h3><p class="mu" style="margin:2px 0 10px">${h.city} · ${fmtDate(h.date)} · ${h.time}</p>
<div class="qr">${qr(h.code, 160)}</div>
<div style="font:700 26px Georgia,serif;letter-spacing:2px;margin:8px 0 10px">${h.code}</div>
<div style="margin-bottom:12px"><div class="row"><span>Status</span><b>${l}</b></div><div class="row"><span>Atas nama</span><span>${esc(h.name)}</span></div><div class="row"><span>Jumlah tamu</span><span>${h.guests}</span></div>${h.table ? `<div class="row"><span>Meja</span><b>${h.table}</b></div>` : ""}<div class="row"><span>Reservasi meja</span><span>${rp(FEE)}</span></div>${items}<div class="row"><b>Total (QRIS)</b><b>${rp(h.total)}</b></div></div>
<button class="btn pri" onclick="cl();startBooking('${h.city}',${h.ri ?? 0})">Pesan lagi</button><button class="back" onclick="cl()">Tutup</button></div></div>`;
}

function akun() {
  const spent = mh()
      .filter((h) => h.status !== "batal")
      .reduce((s, h) => s + h.total, 0),
    ini = (user.name.trim()[0] || "T").toUpperCase();
  $("app").innerHTML = `
<div class="card r" style="cursor:default"><div class="av">${esc(ini)}</div><div><h3>${esc(user.name) || "Tamu"}</h3><small class="mu">${esc(user.phone) || "Nomor WhatsApp belum diisi"}</small></div></div>
<div class="stat"><div class="card"><b>${mh().length}</b><span class="mu">Reservasi</span></div><div class="card"><b>${rp(spent)}</b><span class="mu">Total belanja</span></div></div>
<div class="card"><b>Data diri</b>
<div class="field"><label for="un">Nama</label><input id="un" value="${esc(user.name)}" placeholder="Nama lengkap"></div>
<div class="field"><label for="up">No. WhatsApp</label><input id="up" type="tel" value="${esc(user.phone)}" placeholder="08xxxxxxxxxx"></div>
<div class="field"><label for="ue">Email (opsional)</label><input id="ue" type="email" value="${esc(user.email)}" placeholder="nama@email.com"></div>
<p id="err" class="mu" style="margin:8px 0 0;color:var(--dng)"></p>
<button class="btn pri" style="margin-top:10px" onclick="saveUser()">Simpan perubahan</button></div>
<div class="card"><b>Tampilan</b><div class="seg">${[
    ["auto", "Otomatis"],
    ["light", "Terang"],
    ["dark", "Gelap"],
  ]
    .map(
      ([k, l]) =>
        `<button class="${theme == k ? "on" : ""}" onclick="theme='${k}';save();applyTheme();akun()">${l}</button>`,
    )
    .join("")}</div></div>
<div class="card"><b>Akun</b><p class="mu" style="margin:4px 0 10px">Masuk sebagai ${admin ? `admin <b>${esc(myName())}</b>, ${admin.c}` : "pelanggan"}.</p>${admin ? `<button class="btn pri" onclick="go('adash')">Buka panel admin</button><div style="height:8px"></div>` : ""}<button class="btn dng" onclick="logout()">Keluar</button></div>
<div class="card"><b>Data</b><p class="mu" style="margin:4px 0 10px">Riwayat dan data diri disimpan di perangkat ini.</p><button class="btn dng" ${mh().length ? "" : "disabled"} onclick="askWipe()">Hapus riwayat booking</button></div>
<p class="mu" style="text-align:center;font-size:12px">BUKBEL · Sumbawa, Mataram, Bima</p>`;
}
function saveUser() {
  const n = $("un").value.trim(),
    p = $("up").value.trim(),
    e = $("ue").value.trim();
  let err = "";
  if (p && !/^0\d{8,13}$/.test(p.replace(/\D/g, "")))
    err = "Nomor WhatsApp harus diawali 0 dan 9–14 angka.";
  else if (e && !/^\S+@\S+\.\S+$/.test(e)) err = "Format email belum benar.";
  if (err) {
    $("err").textContent = err;
    return;
  }
  user = { name: n, phone: p, email: e };
  if (accts[sess]) Object.assign(accts[sess], { name: n, phone: p, email: e });
  f.name = n;
  f.phone = p;
  save();
  akun();
  toast("Perubahan disimpan");
}
function askWipe() {
  $("ov").innerHTML =
    `<div class="ov"><div class="box"><div style="font-size:40px">🗑️</div><h3 style="margin:0">Hapus semua riwayat?</h3><p class="mu">${mh().length} reservasi akan dihapus dan mejanya tersedia lagi. Tindakan ini tidak bisa dibatalkan.</p><button class="btn dng" onclick="wipe()">Hapus riwayat</button><button class="back" onclick="cl()">Batal</button></div></div>`;
}
function wipe() {
  hist = hist.filter((h) => h.uid !== sess);
  save();
  cl();
  go(tab);
  toast("Riwayat dihapus");
}

/* =========================================================
         SISI ADMIN
         ========================================================= */
function adash() {
  const t = today(),
    act = mine().filter((h) => h.status !== "batal"),
    td = act
      .filter((h) => h.date === t)
      .sort((a, b) => a.time.localeCompare(b.time)),
    rev = act.reduce((s, h) => s + h.total, 0),
    gs = td.reduce((s, h) => s + h.guests, 0),
    wait = td.filter((h) => h.status === "baru").length,
    by = {};
  mine().forEach((h) => {
    const k =
      { baru: "Baru", hadir: "Hadir", selesai: "Selesai", batal: "Batal" }[
        h.status
      ] || h.status;
    by[k] = (by[k] || 0) + 1;
  });
  const rows = Object.entries(by)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6),
    mx = rows[0] ? rows[0][1] : 1;
  $("app").innerHTML =
    `<h2 class="ttl">Dashboard</h2><p class="mu" style="margin:0">${esc(myName())} · ${fmtDate(t)}</p>
<div class="stat4">
<div class="card"><b>${td.length}</b><span class="mu">Reservasi hari ini</span></div>
<div class="card"><b>${gs}</b><span class="mu">Tamu hari ini</span></div>
<div class="card"><b>${wait}</b><span class="mu">Menunggu check-in</span></div>
<div class="card"><b>${rp(rev)}</b><span class="mu">Total pendapatan</span></div></div>
<div class="sec"><b>Reservasi hari ini</b><button onclick="aFilter='all';aQuery='';go('ares')">Lihat semua</button></div>
${
  td.length
    ? td
        .slice(0, 6)
        .map((h) => {
          const [l, k] = stLabel(h);
          return `<div class="card hc" onclick="aQuery='${h.code}';aFilter='all';go('ares')"><div class="top"><b>${h.time} · ${esc(h.name)}</b><span class="badge ${k}">${l}</span></div><span class="mu">${h.guests} tamu${h.table ? " · Meja " + h.table : ""}</span></div>`;
        })
        .join("")
    : `<div class="empty"><div class="big">📋</div><b>Belum ada reservasi hari ini</b><p>Reservasi pelanggan akan muncul di sini. Mau coba dulu dengan data contoh?</p><button class="btn pri" onclick="seed()">Tambah data contoh</button></div>`
}
${rows.length ? `<div class="sec"><b>Reservasi per status</b></div><div class="card"><div class="bars">${rows.map(([k, v]) => `<div><div class="lbl"><span>${esc(k)}</span><b>${v}</b></div><div class="tr"><i style="width:${Math.round((v / mx) * 100)}%"></i></div></div>`).join("")}</div></div>` : ""}`;
}

function ares() {
  const c = (k) => mine().filter((h) => k === "all" || h.status === k).length;
  $("app").innerHTML = `<h2 class="ttl">Reservasi</h2>
<input id="aq" placeholder="Cari kode atau nama tamu" value="${esc(aQuery)}" oninput="aQuery=this.value;alist()" style="margin-top:8px" aria-label="Cari reservasi">
<div class="tabs">${[
    ["all", "Semua"],
    ["baru", "Baru"],
    ["hadir", "Hadir"],
    ["selesai", "Selesai"],
    ["batal", "Batal"],
  ]
    .map(
      ([k, l]) =>
        `<button class="tab ${aFilter === k ? "on" : ""}" onclick="aFilter='${k}';ares()">${l} ${c(k)}</button>`,
    )
    .join("")}</div>
<div id="alist"></div>`;
  alist();
}
function alist() {
  const q = aQuery.trim().toLowerCase(),
    arr = mine()
      .filter(
        (h) =>
          (aFilter === "all" || h.status === aFilter) &&
          (!q || (h.code + " " + h.name).toLowerCase().includes(q)),
      )
      .sort((a, b) => (b.date + b.time).localeCompare(a.date + a.time));
  $("alist").innerHTML = arr.length
    ? arr.map(acard).join("")
    : `<div class="empty"><div class="big">📋</div><b>Tidak ada reservasi</b><p>Coba ganti filter atau kata kunci.</p></div>`;
}
function acard(h) {
  const [l, k] = stLabel(h),
    wa =
      "https://wa.me/62" + String(h.phone).replace(/\D/g, "").replace(/^0/, ""),
    its = (h.items || []).map((x) => `${x.q}× ${x.n}`).join(", "),
    acts =
      h.status === "baru"
        ? `<button class="btn pri" onclick="setSt('${h.code}','hadir')">Check-in</button><button class="btn dng" onclick="askCancel('${h.code}')">Batalkan</button>`
        : h.status === "hadir"
          ? `<button class="btn pri" onclick="setSt('${h.code}','selesai')">Selesaikan</button>`
          : "";
  return `<div class="card"><div class="top"><b>${esc(h.name)}</b><span class="badge ${k}">${l}</span></div>
<div class="mu">${fmtDate(h.date)} · ${h.time} · ${h.guests} tamu${h.table ? " · Meja " + h.table : ""}</div>
<div class="row" style="margin-top:6px"><span><a class="wa" href="${wa}" target="_blank" rel="noopener">${esc(h.phone)}</a></span><b>${rp(h.total)}</b></div>
<div class="row"><span class="mu">Kode ${h.code}</span></div>
${its ? `<div class="mu" style="margin-top:2px">Pesanan: ${esc(its)}</div>` : ""}
${acts ? `<div class="acts">${acts}</div>` : ""}</div>`;
}
function setSt(code, st) {
  const h = mine().find((x) => x.code === code);
  if (!h) return;
  h.status = st;
  save();
  cl();
  renderNav();
  PAGES[tab]();
  toast(
    st === "hadir"
      ? "Tamu sudah check-in"
      : st === "selesai"
        ? "Reservasi selesai"
        : "Reservasi dibatalkan",
  );
}
function askCancel(code) {
  const h = mine().find((x) => x.code === code);
  if (!h) return;
  $("ov").innerHTML =
    `<div class="ov"><div class="box"><div style="font-size:40px">⚠️</div><h3 style="margin:0">Batalkan reservasi ${h.code}?</h3><p class="mu">${esc(h.name)} · ${h.time}${h.table ? " · Meja " + h.table : ""}. Meja akan tersedia lagi. Pengembalian dana dilakukan manual lewat QRIS.</p><button class="btn dng" onclick="setSt('${h.code}','batal')">Ya, batalkan</button><button class="back" onclick="cl()">Kembali</button></div></div>`;
}

function ameja() {
  if (!am.date) am.date = today();
  const c = admin.c,
    i = admin.i,
    sts = TABLES.map((t) => tblState(c, i, t.id, am.date, am.time).s),
    n = (k) => sts.filter((x) => x === k).length;
  $("app").innerHTML =
    `<h2 class="ttl">Denah meja</h2><p class="mu" style="margin:0">${esc(myName())}. Pilih tanggal dan jam, lalu ketuk meja untuk melihat detail.</p>
<div class="card">
<div class="sel2"><div><label>Tanggal</label><input type="date" value="${am.date}" onchange="am.date=this.value||today();ameja()"></div>
<div><label>Jam</label><select onchange="am.time=this.value;ameja()">${TIMES.map((t) => `<option ${t == am.time ? "selected" : ""}>${t}</option>`).join("")}</select></div></div>
<p class="sum"><b>${n("free")}</b> kosong · <b>${n("taken")}</b> terisi · <b>${n("off")}</b> nonaktif</p>
${tableMap(c, i, am.date, am.time, { admin: true, fn: "atbl" })}</div>`;
}
function atbl(id) {
  const st = tblState(admin.c, admin.i, id, am.date, am.time),
    t = TABLES.find((x) => x.id === id);
  let body;
  if (st.s === "taken") {
    const b = st.b,
      [l] = stLabel(b);
    body = `<div style="margin:10px 0"><div class="row"><span>Atas nama</span><b>${esc(b.name)}</b></div><div class="row"><span>Jam</span><span>${b.time}</span></div><div class="row"><span>Tamu</span><span>${b.guests}</span></div><div class="row"><span>Status</span><span>${l}</span></div><div class="row"><span>Kode</span><b>${b.code}</b></div></div><button class="btn pri" onclick="cl();aQuery='${b.code}';aFilter='all';go('ares')">Buka reservasi</button>`;
  } else
    body = `<p class="mu">${st.s === "off" ? "Meja ini nonaktif dan tidak bisa dipesan pelanggan." : "Meja ini tersedia. Nonaktifkan jika sedang diperbaiki atau dipakai tamu tanpa reservasi."}</p><button class="btn pri" onclick="togOff('${id}')">${st.s === "off" ? "Aktifkan meja" : "Nonaktifkan meja"}</button>`;
  $("ov").innerHTML =
    `<div class="ov" onclick="if(event.target===this)cl()"><div class="box"><h3 style="margin:0">Meja ${id}</h3><p class="mu" style="margin:2px 0 0">${t.cap} kursi · ${t.zone}</p>${body}<button class="back" onclick="cl()">Tutup</button></div></div>`;
}
function togOff(id) {
  const k = tk(admin.c, admin.i, id);
  if (blocked[k]) delete blocked[k];
  else blocked[k] = 1;
  save();
  cl();
  ameja();
}

function amenu() {
  newImg = "";
  const r = R[admin.c][admin.i],
    all = r.m.map((s, k) => ({
      k,
      ...parseM(s),
      img: pics["m|" + gk(r, parseM(s).n)] || "",
    })),
    on = all.filter((m) => !gone[gk(r, m.n)]),
    ex = extra[r.n] || [],
    off = all.length - on.length,
    row = (m, fn, ref) =>
      `<div class="m">${thumb("menu", m.n, m.e, "mi", m.img)}<div class="t"><b>${esc(m.n)}</b><span class="mu">${rp(m.p)}</span></div><div class="ab"><button class="btn sm" onclick="viewPic(this)">Lihat</button><label class="btn sm">${m.img ? "Ganti foto" : "Foto"}<input type="file" accept="image/*" hidden onchange="setMenuPic(this,${ref})"></label>${m.img ? `<button class="btn sm" onclick="clearMenuPic(${ref})">Reset</button>` : ""}<button class="btn dng sm" onclick="${fn}">Hapus</button></div></div>`;
  $("app").innerHTML =
    `<h2 class="ttl">Menu</h2><p class="mu" style="margin:0">${esc(myName())}. ${on.length + ex.length} menu tampil di halaman pelanggan.</p>
<div class="card"><b>Tambah menu</b>
<div class="field"><label for="nmn">Nama menu</label><input id="nmn" maxlength="40" placeholder="Contoh: Ayam Penyet"></div>
<div class="grid field"><div><label for="nmp">Harga (Rp)</label><input id="nmp" inputmode="numeric" maxlength="7" placeholder="25000"></div><div><label for="nme">Emoji (opsional)</label><input id="nme" maxlength="8" placeholder="🍽️"></div></div>
<div class="field"><label for="nmf">Foto (opsional)</label><input id="nmf" type="file" accept="image/*" onchange="pickImg(this)"><p id="nmimg" class="mu" style="margin:4px 0 0"></p></div>
<p id="nmerr" class="mu" style="margin:6px 0 0;color:var(--dng)"></p>
<button class="btn pri" style="margin-top:10px" onclick="addMenu()">Tambah menu</button></div>
<div class="card"><b>Daftar menu</b>${on.map((m) => row(m, `askDelMenu(${m.k})`, `'b',${m.k}`)).join("")}${ex.map((m, j) => row({ ...m, e: esc(m.e) }, `askDelExtra(${j})`, `'x',${j}`)).join("")}</div>
${off ? `<button class="btn sec2" onclick="restoreMenu()">Pulihkan ${off} menu bawaan yang dihapus</button>` : ""}`;
}
/* Perkecil gambar (maks 480px) lalu kembalikan sebagai data URL JPEG */
function resizeImg(fl, ok, fail, type = "image/jpeg") {
  const rd = new FileReader();
  rd.onload = () => {
    const im = new Image();
    im.onload = () => {
      const sc = Math.min(1, 480 / Math.max(im.width, im.height)),
        c = document.createElement("canvas");
      c.width = Math.round(im.width * sc);
      c.height = Math.round(im.height * sc);
      c.getContext("2d").drawImage(im, 0, 0, c.width, c.height);
      ok(c.toDataURL(type, 0.8));
    };
    im.onerror = () => fail && fail();
    im.src = rd.result;
  };
  rd.onerror = () => fail && fail();
  rd.readAsDataURL(fl);
}
function pickImg(inp) {
  const fl = inp.files[0],
    msg = $("nmimg");
  newImg = "";
  if (!fl) return (msg.textContent = "");
  resizeImg(
    fl,
    (d) => {
      newImg = d;
      msg.textContent = "Foto siap dipakai.";
    },
    () => (msg.textContent = "File itu bukan gambar yang valid."),
  );
}
// Simpan foto ganti; jika penyimpanan penuh, batalkan perubahan
function setPic(inp, apply, undo, after, type) {
  const fl = inp.files[0];
  if (!fl) return;
  resizeImg(
    fl,
    (d) => {
      apply(d);
      if (!save()) {
        undo();
        return toast("Penyimpanan penuh. Hapus beberapa foto dulu.");
      }
      after();
      toast("Foto diperbarui");
    },
    () => toast("File itu bukan gambar yang valid."),
    type,
  );
}
function setMenuPic(inp, kind, k) {
  const r = R[admin.c][admin.i];
  if (kind === "x") {
    const m = (extra[r.n] || [])[k];
    if (!m) return;
    const old = m.img;
    setPic(
      inp,
      (d) => (m.img = d),
      () => (m.img = old),
      amenu,
    );
  } else {
    const key = "m|" + gk(r, parseM(r.m[k]).n),
      old = pics[key];
    setPic(
      inp,
      (d) => (pics[key] = d),
      () => (old ? (pics[key] = old) : delete pics[key]),
      amenu,
    );
  }
}
function clearMenuPic(kind, k) {
  const r = R[admin.c][admin.i];
  if (kind === "x") {
    const m = (extra[r.n] || [])[k];
    if (m) m.img = "";
  } else delete pics["m|" + gk(r, parseM(r.m[k]).n)];
  save();
  amenu();
  toast("Foto dikembalikan ke ikon");
}
function viewPic(btn) {
  const im = btn.closest(".m, .r").querySelector(".ico img");
  if (!im) return toast("Belum ada foto");
  $("ov").innerHTML =
    `<div class="ov" onclick="if(event.target===this)cl()"><div class="box"><h3 style="margin:0 0 10px">${esc(im.alt)}</h3><img src="${esc(im.src)}" alt="${esc(im.alt)}" style="width:100%;border-radius:12px;display:block"><button class="back" onclick="cl()">Tutup</button></div></div>`;
}
function setRestoPic(inp) {
  const r = R[admin.c][admin.i],
    key = "r|" + r.n,
    old = pics[key];
  setPic(
    inp,
    (d) => (pics[key] = d),
    () => (old ? (pics[key] = old) : delete pics[key]),
    aset,
  );
}
// Logo disimpan sebagai PNG agar latar transparan tetap transparan
function setLogo(inp) {
  const key = "l|" + myName(),
    old = pics[key];
  setPic(
    inp,
    (d) => (pics[key] = d),
    () => (old ? (pics[key] = old) : delete pics[key]),
    () => {
      renderNav();
      aset();
    },
    "image/png",
  );
}
function clearLogo() {
  delete pics["l|" + myName()];
  save();
  renderNav();
  aset();
  toast("Logo dihapus");
}
function clearRestoPic() {
  delete pics["r|" + R[admin.c][admin.i].n];
  save();
  aset();
  toast("Foto dikembalikan ke ikon");
}
function addMenu() {
  const r = R[admin.c][admin.i],
    n = $("nmn").value.trim(),
    p = +$("nmp").value.replace(/\D/g, ""),
    e = $("nme").value.trim() || "🍽️";
  let err = "";
  if (n.length < 2) err = "Nama menu minimal 2 huruf.";
  else if (n.includes("|")) err = "Nama menu tidak boleh memakai tanda |.";
  else if (!(p >= 1000)) err = "Harga minimal Rp 1.000.";
  else if (menu(r).some((m) => m.n.toLowerCase() === esc(n).toLowerCase()))
    err = "Nama menu itu sudah ada.";
  if (err) {
    $("nmerr").textContent = err;
    return;
  }
  (extra[r.n] = extra[r.n] || []).push({ e, n, p, img: newImg });
  save();
  amenu();
  toast("Menu ditambahkan");
}
function askDelExtra(j) {
  const r = R[admin.c][admin.i],
    m = (extra[r.n] || [])[j];
  if (!m) return;
  if (menu(r).length <= 1) {
    toast("Sisakan minimal 1 menu");
    return;
  }
  $("ov").innerHTML =
    `<div class="ov"><div class="box"><div style="font-size:40px">🗑️</div><h3 style="margin:0">Hapus menu ini?</h3><p class="mu">${esc(m.n)} (${rp(m.p)}) akan dihapus permanen. Reservasi yang sudah ada tidak terpengaruh.</p><button class="btn dng" onclick="delExtra(${j})">Hapus menu</button><button class="back" onclick="cl()">Batal</button></div></div>`;
}
function delExtra(j) {
  const r = R[admin.c][admin.i];
  if (menu(r).length <= 1 || !(extra[r.n] || [])[j]) return cl();
  extra[r.n].splice(j, 1);
  save();
  cl();
  amenu();
  toast("Menu dihapus");
}
function askDelMenu(k) {
  const r = R[admin.c][admin.i],
    m = parseM(r.m[k]);
  if (menu(r).length <= 1) {
    toast("Sisakan minimal 1 menu");
    return;
  }
  $("ov").innerHTML =
    `<div class="ov"><div class="box"><div style="font-size:40px">🗑️</div><h3 style="margin:0">Hapus menu ini?</h3><p class="mu">${esc(m.n)} (${rp(m.p)}) tidak akan tampil lagi di halaman pelanggan. Reservasi yang sudah ada tidak terpengaruh. Bisa dipulihkan kapan saja.</p><button class="btn dng" onclick="delMenu(${k})">Hapus menu</button><button class="back" onclick="cl()">Batal</button></div></div>`;
}
function delMenu(k) {
  const r = R[admin.c][admin.i];
  if (menu(r).length <= 1) return cl();
  gone[gk(r, parseM(r.m[k]).n)] = 1;
  save();
  cl();
  amenu();
  toast("Menu dihapus");
}
function restoreMenu() {
  const r = R[admin.c][admin.i];
  r.m.forEach((s) => delete gone[gk(r, parseM(s).n)]);
  save();
  amenu();
  toast("Menu dipulihkan");
}

function aset() {
  const n = mine().length;
  $("app").innerHTML =
    `<h2 class="ttl">Pengaturan admin</h2><p class="mu" style="margin:0">${esc(myName())}, ${admin.c}</p>
<div class="card"><b>Logo restoran</b><p class="mu" style="margin:4px 0 10px">Logo tampil di samping nama restoran.</p>${lg(myR()) ? `<p style="margin:0 0 10px">${lg(myR())}</p>` : ""}<div class="acts" style="margin:0"><label class="btn pri" style="text-align:center">${lg(myR()) ? "Ganti logo" : "Unggah logo"}<input type="file" accept="image/*" hidden onchange="setLogo(this)"></label>${lg(myR()) ? `<button class="btn" onclick="clearLogo()">Hapus</button>` : ""}</div></div>
<div class="card"><b>Foto restoran</b><p class="mu" style="margin:4px 0 10px">Foto ini tampil menggantikan ikon di halaman pelanggan.</p><div class="r" style="cursor:default">${thumb("resto", myR().n, myR().e, "", rimg(myR()))}<div class="acts" style="margin:0;flex:1"><button class="btn" onclick="viewPic(this)">Lihat</button><label class="btn pri" style="text-align:center">${rimg(myR()) ? "Ganti foto" : "Unggah foto"}<input type="file" accept="image/*" hidden onchange="setRestoPic(this)"></label>${rimg(myR()) ? `<button class="btn" onclick="clearRestoPic()">Reset</button>` : ""}</div></div></div>
<div class="card"><b>Ubah PIN</b><p class="mu" style="margin:4px 0 0">PIN ini hanya berlaku untuk restoran Anda.</p><div class="field"><label for="np">PIN baru (4–6 angka)</label><input id="np" type="password" inputmode="numeric" maxlength="6" autocomplete="off"></div><p id="nperr" class="mu" style="margin:6px 0 0;color:var(--dng)"></p><button class="btn pri" style="margin-top:10px" onclick="savePin()">Simpan PIN</button></div>
<div class="card"><b>Data contoh</b><p class="mu" style="margin:4px 0 10px">Tambah beberapa reservasi palsu untuk restoran ini guna mencoba dashboard dan denah meja.</p><button class="btn pri" onclick="seed()">Tambah data contoh</button><div style="height:8px"></div><button class="btn dng" ${n ? "" : "disabled"} onclick="askWipeA()">Hapus semua reservasi restoran ini</button></div>
<div class="card"><b>Mode</b><div style="height:8px"></div><button class="btn pri" onclick="go('home')">Lihat sebagai pelanggan</button><div style="height:8px"></div><button class="btn dng" onclick="logoutAdmin()">Keluar dari admin</button></div>
<div class="note">Demo: PIN dan semua data disimpan di browser perangkat ini. Admin hanya melihat dan mengelola reservasi restorannya sendiri. Untuk dipakai sungguhan, butuh server, database, dan login admin yang aman.</div>`;
}
function askWipeA() {
  $("ov").innerHTML =
    `<div class="ov"><div class="box"><div style="font-size:40px">🗑️</div><h3 style="margin:0">Hapus semua reservasi?</h3><p class="mu">${mine().length} reservasi di ${esc(myName())} akan dihapus dan mejanya tersedia lagi. Restoran lain tidak terpengaruh. Tindakan ini tidak bisa dibatalkan.</p><button class="btn dng" onclick="wipeA()">Hapus reservasi</button><button class="back" onclick="cl()">Batal</button></div></div>`;
}
function wipeA() {
  hist = hist.filter((h) => !(h.city === admin.c && h.ri === admin.i));
  save();
  cl();
  renderNav();
  aset();
  toast("Reservasi dihapus");
}
function savePin() {
  const v = $("np").value;
  if (!/^\d{4,6}$/.test(v)) {
    $("nperr").textContent = "PIN harus 4–6 angka.";
    return;
  }
  pins[rk(admin.c, admin.i)] = v;
  save();
  aset();
  toast("PIN diperbarui");
}
function logoutAdmin() {
  logout();
}
function seed() {
  const names = [
      "Budi Santoso",
      "Siti Aminah",
      "Lalu Ahmad",
      "Dewi Lestari",
      "Made Wirawan",
      "Rina Marlina",
    ],
    sts = ["baru", "baru", "hadir", "baru", "selesai", "baru"],
    gs = [2, 4, 3, 6, 2, 4];
  let n = 0;
  names.forEach((nm, k) => {
    const c = admin.c,
      i = admin.i,
      date = k < 4 ? today() : addDays(1),
      time = TIMES[(k * 2 + 1) % TIMES.length],
      t = TABLES.find(
        (t) => t.cap >= gs[k] && tblState(c, i, t.id, date, time).s === "free",
      );
    if (!t) return;
    const r = R[c][i],
      m = menu(r)[0],
      q = 1 + (k % 3);
    hist.push({
      uid: "demo",
      code: "DMO" + Math.random().toString(36).slice(2, 6).toUpperCase(),
      city: c,
      ri: i,
      r: r.n,
      e: r.e,
      name: nm,
      phone: "0812345678" + k + "0",
      date,
      time,
      guests: gs[k],
      table: t.id,
      items: [{ n: m.n, q, p: m.p }],
      total: FEE + m.p * q,
      status: sts[k],
      demo: true,
    });
    n++;
  });
  save();
  renderNav();
  PAGES[tab]();
  toast(n + " data contoh ditambahkan");
}

/* =========================================================
         GERBANG MASUK & DAFTAR (tampilan depan)
         ========================================================= */
// Hash sederhana untuk demo. Untuk produksi, kata sandi harus di-hash di server.
const hp = (p, salt) => {
    let h = 5381;
    for (const c of salt + "|" + p) h = (h * 33) ^ c.charCodeAt(0);
    return (h >>> 0).toString(36);
  },
  gate = (on) => document.body.classList.toggle("gate", on),
  AF = (id, ic, ph, type = "text", at = "") =>
    `<div class="af"><span class="ic" aria-hidden="true">${ic}</span><input id="${id}" type="${type}" placeholder="${ph}" aria-label="${ph}" ${at}>${type === "password" ? `<button type="button" class="eye" aria-label="Tampilkan kata sandi" onclick="eye('${id}',this)">👁️</button>` : ""}</div>`;
function setAu(k, v) {
  au[k] = v;
  authView();
}
function eye(id, b) {
  const i = $(id),
    show = i.type === "password";
  i.type = show ? "text" : "password";
  b.textContent = show ? "🙈" : "👁️";
  b.setAttribute(
    "aria-label",
    show ? "Sembunyikan kata sandi" : "Tampilkan kata sandi",
  );
}
function authView() {
  gate(true);
  cl();
  const u = au.role === "user",
    m = au.mode === "masuk",
    resto = `<div class="af"><span class="ic" aria-hidden="true">🍽️</span><select id="a_r" aria-label="Restoran">${Object.keys(
      R,
    )
      .map(
        (c) =>
          `<optgroup label="${c}">${R[c].map((r, i) => `<option value="${c}|${i}">${esc(r.n)}</option>`).join("")}</optgroup>`,
      )
      .join("")}</select></div>`,
    pw2 =
      AF(
        "a_pw",
        "🔒",
        "Kata sandi (min. 6 karakter)",
        "password",
        'autocomplete="new-password"',
      ) +
      AF(
        "a_pw2",
        "🔒",
        "Ulangi kata sandi",
        "password",
        'autocomplete="new-password"',
      );
  let fields;
  if (u && m)
    fields =
      AF(
        "a_id",
        "📱",
        "No. WhatsApp",
        "tel",
        'inputmode="numeric" autocomplete="username"',
      ) +
      AF(
        "a_pw",
        "🔒",
        "Kata sandi",
        "password",
        'autocomplete="current-password"',
      );
  else if (u)
    fields =
      AF(
        "a_nm",
        "👤",
        "Nama lengkap",
        "text",
        'maxlength="40" autocomplete="name"',
      ) +
      AF(
        "a_id",
        "📱",
        "No. WhatsApp (08xxxxxxxxxx)",
        "tel",
        'inputmode="numeric" autocomplete="tel"',
      ) +
      pw2;
  else if (m)
    fields =
      AF("a_id", "✉️", "Email admin", "email", 'autocomplete="username"') +
      AF(
        "a_pw",
        "🔒",
        "Kata sandi",
        "password",
        'autocomplete="current-password"',
      );
  else
    fields =
      AF(
        "a_nm",
        "👤",
        "Nama pengelola",
        "text",
        'maxlength="40" autocomplete="name"',
      ) +
      AF("a_id", "✉️", "Email admin", "email", 'autocomplete="email"') +
      resto +
      AF(
        "a_pin",
        "🔑",
        "PIN restoran",
        "password",
        'inputmode="numeric" maxlength="6" autocomplete="off"',
      ) +
      pw2;
  const sub = u
    ? m
      ? "Masukkan nomor WhatsApp dan kata sandi untuk melanjutkan"
      : "Buat akun pelanggan untuk mulai booking meja"
    : m
      ? "Masukkan email dan kata sandi admin restoran"
      : "Daftarkan akun admin untuk restoran Anda. Perlu PIN restoran (demo: 1234)";
  $("auth").innerHTML =
    `<div class="au-top"><div class="au-brand">BUKBEL</div><p class="au-w">Selamat datang!</p><p class="au-s">Booking meja &amp; pesan makanan<br>Sumbawa · Mataram · Bima</p></div>
<div class="au-sheet"><div class="seg two" role="group" aria-label="Masuk sebagai">${[
      ["user", "Pelanggan"],
      ["admin", "Admin restoran"],
    ]
      .map(
        ([k, l]) =>
          `<button type="button" class="${au.role === k ? "on" : ""}" aria-pressed="${au.role === k}" onclick="setAu('role','${k}')">${l}</button>`,
      )
      .join("")}</div>
<h2 class="au-h">${m ? "Masuk" : "Daftar"}</h2><p class="mu" style="margin:0">${sub}</p>
<form onsubmit="event.preventDefault();authGo()" novalidate>${fields}<p id="aerr" class="aerr" role="alert"></p><button class="btn pri" type="submit">${m ? "Masuk" : "Daftar"}</button></form>
<p class="au-sw">${m ? "Belum punya akun?" : "Sudah punya akun?"} <button type="button" class="lnk" onclick="setAu('mode','${m ? "daftar" : "masuk"}')">${m ? "Daftar" : "Masuk"}</button></p></div>`;
  $("auth").scrollTop = 0;
}
function authGo() {
  const v = (id) => ($(id) ? $(id).value : ""),
    bad = (t) => {
      $("aerr").textContent = t;
    },
    u = au.role === "user",
    m = au.mode === "masuk",
    pw = v("a_pw");
  let key = u ? v("a_id").replace(/\D/g, "") : v("a_id").trim().toLowerCase();
  if (u && key.startsWith("62")) key = "0" + key.slice(2);
  const id = au.role + ":" + key;
  if (m) {
    const a = accts[id];
    if (!key || !a || a.pw !== hp(pw, id))
      return bad(
        u
          ? "Nomor WhatsApp atau kata sandi salah."
          : "Email atau kata sandi salah.",
      );
    return startSess(id);
  }
  const nm = v("a_nm").trim();
  let c, i;
  if (nm.length < 2) return bad("Nama minimal 2 huruf.");
  if (u && !/^0\d{8,13}$/.test(key))
    return bad("Nomor WhatsApp harus diawali 0 dan 9–14 angka.");
  if (!u && !/^\S+@\S+\.\S+$/.test(key))
    return bad("Format email belum benar.");
  if (!u) {
    [c, i] = v("a_r").split("|");
    i = +i;
    if (v("a_pin") !== pinOf(c, i)) return bad("PIN restoran salah.");
  }
  if (pw.length < 6) return bad("Kata sandi minimal 6 karakter.");
  if (pw !== v("a_pw2")) return bad("Kata sandi dan ulangannya tidak sama.");
  if (accts[id])
    return bad(
      u
        ? "Nomor ini sudah terdaftar. Silakan masuk."
        : "Email ini sudah terdaftar. Silakan masuk.",
    );
  accts[id] = u
    ? { role: "user", name: nm, phone: key, email: "", pw: hp(pw, id) }
    : { role: "admin", name: nm, email: key, c, i, pw: hp(pw, id) };
  startSess(id, true);
}
function startSess(id, isNew) {
  const a = accts[id];
  sess = id;
  if (a.role === "admin") {
    admin = { c: a.c, i: a.i };
    am.date = "";
    user = { name: a.name, phone: "", email: a.email || "" };
  } else {
    admin = null;
    user = { name: a.name, phone: a.phone || "", email: a.email || "" };
  }
  f.name = user.name;
  f.phone = user.phone;
  f.table = "";
  cart = {};
  ri = null;
  save();
  gate(false);
  go(admin ? "adash" : "home");
  toast((isNew ? "Akun dibuat. Halo, " : "Halo, ") + esc(a.name.split(" ")[0]));
}
function logout() {
  sess = null;
  admin = null;
  user = { name: "", phone: "", email: "" };
  f.name = f.phone = f.table = "";
  cart = {};
  ri = null;
  save();
  au = { mode: "masuk", role: "user" };
  authView();
}

Object.assign(PAGES, {
  home,
  booking,
  riwayat,
  akun,
  adash,
  ares,
  ameja,
  amenu,
  aset,
});
load();
applyTheme();
sess ? go(admin ? "adash" : "home") : authView();

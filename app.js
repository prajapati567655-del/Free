/* =========================================================
   ADVENU — Interactive Application Logic
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  const OFFERS = [
    {
      id: "ADV-101",
      name: "Bitcoin Profit Pro",
      category: "Financial",
      payout: 65.00,
      payoutLabel: "$65.00 CPA",
      epc: 1.85,
      geos: ["US", "UK", "DE"],
      geoFlags: "🇺🇸 US, 🇬🇧 UK, 🇩🇪 DE",
      cr: 18.5,
      hot: "Top Performer",
      art: "crypto",
      desc: "High-converting Tier-1 crypto trading funnel with instant S2S attribution and dedicated multi-language pre-landers.",
      allowedTraffic: "Native, Search PPC, Social, Push, Email"
    },
    {
      id: "ADV-102",
      name: "CyberQuest Gaming Campaigns",
      category: "Gaming",
      payout: 8.30,
      payoutLabel: "$8.30 CPA",
      epc: 0.94,
      geos: ["US", "UK", "DE", "CA"],
      geoFlags: "🇺🇸 US, 🇬🇧 UK, 🇩🇪 DE",
      cr: 14.6,
      hot: "High Volume",
      art: "gaming",
      desc: "Next-gen PC & mobile esports RPG registration campaign. Pays on verified free account creation + tutorial completion.",
      allowedTraffic: "YouTube, Twitch, TikTok, Display, In-App"
    },
    {
      id: "ADV-103",
      name: "E-commerce MegaStore VIP",
      category: "E-commerce",
      payout: 12.50,
      payoutLabel: "$12.50 CPA",
      epc: 1.12,
      geos: ["US", "UK", "DE", "FR"],
      geoFlags: "🇺🇸 US, 🇬🇧 UK, 🇩🇪 DE",
      cr: 16.8,
      hot: "Fast Approval",
      art: "ecommerce",
      desc: "Direct-to-consumer flash-deal marketplace with one-click checkout and industry-leading mobile conversion rate.",
      allowedTraffic: "Meta Ads, Google Shopping, Native, Email"
    },
    {
      id: "ADV-104",
      name: "E-commerce SmartHome Bundle",
      category: "Lead Gen",
      payout: 6.50,
      payoutLabel: "$6.50 CPA",
      epc: 0.85,
      geos: ["US", "UK", "DE"],
      geoFlags: "🇺🇸 US, 🇬🇧 UK, 🇩🇪 DE",
      cr: 12.2,
      hot: "SOI Flow",
      art: "leadgen",
      desc: "Single opt-in consumer giveaway & smart-home savings lead generation campaign with uncapped daily volume.",
      allowedTraffic: "Push, Pop, Social, Native, SMS"
    },
    {
      id: "ADV-105",
      name: "FinTech Credit Boost Pro",
      category: "Financial",
      payout: 24.00,
      payoutLabel: "$24.00 CPA",
      epc: 1.48,
      geos: ["US", "UK", "CA"],
      geoFlags: "🇺🇸 US, 🇬🇧 UK, 🇨🇦 CA",
      cr: 16.9,
      hot: "Exclusive",
      art: "fintech",
      desc: "Personal finance & credit monitoring app with high approval rates and recurring bonus tiers for top publishers.",
      allowedTraffic: "Search, Native, SEO, Financial Blogs"
    },
    {
      id: "ADV-106",
      name: "VPN Shield Ultra Security",
      category: "VPN",
      payout: 18.50,
      payoutLabel: "$18.50 CPA",
      epc: 1.05,
      geos: ["US", "UK", "DE", "AU"],
      geoFlags: "🇺🇸 US, 🇬🇧 UK, 🇩🇪 DE",
      cr: 10.9,
      hot: "Global Offer",
      art: "vpn",
      desc: "Leading privacy & VPN suite with 7-day trial conversion flow. High EPC across iOS, Android, macOS, and Windows.",
      allowedTraffic: "All Non-Incent Traffic, YouTube, Search, Push"
    }
  ];

  const BENEFITS_DATA = {
    publishers: [
      { icon: "💎", title: "Direct Exclusive High-EPC Offers", desc: "Access 3,250+ vetted direct campaigns with custom payout bumps as your volume scales." },
      { icon: "⚡", title: "Guaranteed Net-7 & Weekly Payouts", desc: "Never wait 60 days for your money. Automated payouts via Wire, USDT, Payoneer, or PayPal." },
      { icon: "📊", title: "Real-Time S2S Analytics & Smartlinks", desc: "Instant postback firing with SubID granularity and AI traffic routing to maximize every click." },
      { icon: "🤝", title: "Dedicated 24/7 Affiliate Managers", desc: "Work directly with experienced performance specialists who help optimize landers and funnels." }
    ],
    advertisers: [
      { icon: "🛡️", title: "AI Anti-Fraud & Brand Safety", desc: "Multi-layer click validation blocks bots, click farms, and VPN spoofing before you pay a cent." },
      { icon: "🎯", title: "Pay Only for Verified Results", desc: "Pure CPA, CPL, and CPI pricing models ensure 100% measurable ROI across 190+ geographies." },
      { icon: "🚀", title: "48,000+ Vetted Media Buyers", desc: "Tap into elite search, social, native, and programmatic traffic sources ready to scale." },
      { icon: "⚙️", title: "Seamless API & MMP Integration", desc: "Plug-and-play integrations with AppsFlyer, Adjust, Voluum, RedTrack, and custom CRMs." }
    ]
  };

  let appliedOffers = JSON.parse(localStorage.getItem("advenu_applied_offers") || '["ADV-101","ADV-106"]');
  let currentUser = JSON.parse(localStorage.getItem("advenu_user") || "null");

  const toastEl = document.getElementById("toast");
  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 3200);
  }

  document.querySelectorAll(".toast-trigger").forEach(el => {
    el.addEventListener("click", (e) => { e.preventDefault(); showToast(el.dataset.toast); });
  });

  let totalPaid = 84790431.20;
  let dailyClicks = 9812403;
  function updateTickerNumbers() {
    totalPaid += Math.random() * 14.8 + 3.2;
    dailyClicks += Math.floor(Math.random() * 29 + 7);
    const paidStr = "$" + totalPaid.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const clickStr = dailyClicks.toLocaleString("en-US");
    document.querySelectorAll(".live-total-paid").forEach(el => (el.textContent = paidStr));
    document.querySelectorAll(".live-daily-clicks").forEach(el => (el.textContent = clickStr));
  }
  setInterval(updateTickerNumbers, 2200);

  function initNetworkGlobe() {
    const canvas = document.getElementById("networkGlobe");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const size = 460;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.scale(dpr, dpr);

    const cx = size / 2, cy = size / 2, radius = 165, nodes = [], N = 85;
    for (let i = 0; i < N; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / N);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      nodes.push({
        x: Math.sin(phi) * Math.cos(theta),
        y: Math.cos(phi),
        z: Math.sin(phi) * Math.sin(theta),
        color: i % 3 === 0 ? "#22d3ee" : i % 3 === 1 ? "#a855f7" : "#34d399"
      });
    }

    let angle = 0;
    function draw() {
      ctx.clearRect(0, 0, size, size);
      angle += 0.0045;
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, radius + 16, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(56, 189, 248, 0.14)";
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.beginPath();
      ctx.ellipse(cx, cy, radius + 34, radius * 0.42, -0.35, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(168, 85, 247, 0.22)";
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.restore();

      const cosA = Math.cos(angle), sinA = Math.sin(angle);
      const projected = nodes.map(n => {
        const rx = n.x * cosA - n.z * sinA;
        const rz = n.x * sinA + n.z * cosA;
        const ry = n.y;
        const scale = 320 / (320 - rz * 110);
        return { sx: cx + rx * radius * scale, sy: cy + ry * radius * scale, rz, scale, color: n.color };
      });

      for (let i = 0; i < projected.length; i++) {
        for (let j = i + 1; j < projected.length; j++) {
          const dist = Math.hypot(projected[i].sx - projected[j].sx, projected[i].sy - projected[j].sy);
          if (dist < 62) {
            const alpha = (1 - dist / 62) * 0.32 * ((projected[i].rz + 1.4) / 2.4);
            ctx.beginPath();
            ctx.moveTo(projected[i].sx, projected[i].sy);
            ctx.lineTo(projected[j].sx, projected[j].sy);
            ctx.strokeStyle = `rgba(56, 189, 248, ${Math.max(0.03, alpha)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      projected.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, Math.max(1.4, 2.8 * p.scale), 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = Math.max(0.25, (p.rz + 1.2) / 2.2);
        ctx.fill();
      });
      ctx.globalAlpha = 1;
      requestAnimationFrame(draw);
    }
    draw();
  }
  initNetworkGlobe();

  const CONV_DATASETS = {
    "7d": { total: "124,560", labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"], seriesA: [78000, 142000, 118000, 212000, 148000, 175000, 242000], seriesB: [52000, 96000, 82000, 146000, 108000, 128000, 174000] },
    "30d": { total: "548,920", labels: ["W1", "W2", "W3", "W4", "W5", "W6", "W7"], seriesA: [110000, 165000, 195000, 180000, 230000, 255000, 288000], seriesB: [74000, 112000, 134000, 128000, 162000, 184000, 210000] },
    "90d": { total: "1,642,300", labels: ["M1-A", "M1-B", "M2-A", "M2-B", "M3-A", "M3-B", "Now"], seriesA: [140000, 182000, 210000, 245000, 232000, 275000, 310000], seriesB: [95000, 125000, 152000, 178000, 166000, 198000, 228000] }
  };

  const EARN_DATASETS = {
    "30d": { label: "Last 30 Days", total: "$7,450,800+", labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep"], values: [2.1, 3.4, 4.2, 5.1, 6.2, 4.9, 5.8, 6.9, 7.45] },
    "90d": { label: "This Quarter", total: "$21,840,500+", labels: ["W1", "W2", "W3", "W4", "W5", "W6", "W7", "W8", "W9"], values: [4.2, 4.8, 5.5, 6.1, 5.9, 6.8, 7.3, 7.9, 8.4] },
    "ytd": { label: "Year to Date", total: "$84,790,431+", labels: ["Q1-A", "Q1-B", "Q2-A", "Q2-B", "Q3-A", "Q3-B", "Q4-A", "Q4-B", "YTD"], values: [5.4, 6.1, 6.9, 7.4, 8.1, 8.6, 9.2, 9.8, 10.6] }
  };

  let convPoints = [];
  function renderConversionChart(range = "7d") {
    const canvas = document.getElementById("conversionChart");
    if (!canvas) return;
    const data = CONV_DATASETS[range];
    document.getElementById("convTotalDisplay").textContent = data.total;
    const rect = canvas.parentElement.getBoundingClientRect();
    const w = Math.max(300, rect.width), h = 230, dpr = window.devicePixelRatio || 1;
    canvas.width = w * dpr; canvas.height = h * dpr;
    const ctx = canvas.getContext("2d"); ctx.scale(dpr, dpr);
    const pad = { top: 20, right: 18, bottom: 30, left: 48 };
    const cw = w - pad.left - pad.right, ch = h - pad.top - pad.bottom;
    const maxVal = Math.max(...data.seriesA) * 1.15;
    ctx.clearRect(0, 0, w, h);

    ctx.font = "11px Inter, sans-serif"; ctx.fillStyle = "#64748b"; ctx.strokeStyle = "rgba(148, 163, 184, 0.12)"; ctx.lineWidth = 1;
    for (let i = 0; i <= 4; i++) {
      const y = pad.top + (ch / 4) * i;
      const val = Math.round(maxVal - (maxVal / 4) * i);
      ctx.beginPath(); ctx.moveTo(pad.left, y); ctx.lineTo(w - pad.right, y); ctx.stroke();
      ctx.fillText((val / 1000).toFixed(0) + "k", 6, y + 4);
    }

    const getPts = arr => arr.map((v, i) => ({ x: pad.left + (cw / (arr.length - 1)) * i, y: pad.top + ch - (v / maxVal) * ch, val: v, label: data.labels[i] }));
    const ptsA = getPts(data.seriesA), ptsB = getPts(data.seriesB);
    convPoints = ptsA.map((p, idx) => ({ ...p, valB: ptsB[idx].val }));

    function drawArea(pts, strokeCol, fillStart, fillEnd) {
      const grad = ctx.createLinearGradient(0, pad.top, 0, pad.top + ch);
      grad.addColorStop(0, fillStart); grad.addColorStop(1, fillEnd);
      ctx.beginPath(); ctx.moveTo(pts[0].x, pad.top + ch); ctx.lineTo(pts[0].x, pts[0].y);
      for (let i = 0; i < pts.length - 1; i++) {
        const xc = (pts[i].x + pts[i + 1].x) / 2, yc = (pts[i].y + pts[i + 1].y) / 2;
        ctx.quadraticCurveTo(pts[i].x, pts[i].y, xc, yc);
      }
      ctx.lineTo(pts[pts.length - 1].x, pts[pts.length - 1].y); ctx.lineTo(pts[pts.length - 1].x, pad.top + ch); ctx.closePath();
      ctx.fillStyle = grad; ctx.fill();

      ctx.beginPath(); ctx.moveTo(pts[0].x, pts[0].y);
      for (let i = 0; i < pts.length - 1; i++) {
        const xc = (pts[i].x + pts[i + 1].x) / 2, yc = (pts[i].y + pts[i + 1].y) / 2;
        ctx.quadraticCurveTo(pts[i].x, pts[i].y, xc, yc);
      }
      ctx.lineTo(pts[pts.length - 1].x, pts[pts.length - 1].y);
      ctx.strokeStyle = strokeCol; ctx.lineWidth = 2.5; ctx.stroke();
    }

    drawArea(ptsA, "#22d3ee", "rgba(34, 211, 238, 0.34)", "rgba(34, 211, 238, 0.0)");
    drawArea(ptsB, "#a855f7", "rgba(168, 85, 247, 0.28)", "rgba(168, 85, 247, 0.0)");

    ptsA.forEach(p => {
      ctx.beginPath(); ctx.arc(p.x, p.y, 4, 0, Math.PI * 2); ctx.fillStyle = "#22d3ee"; ctx.fill();
      ctx.strokeStyle = "#060913"; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.fillStyle = "#94a3b8"; ctx.textAlign = "center"; ctx.fillText(p.label, p.x, h - 8);
    });
    ctx.textAlign = "left";
  }

  let earnBars = [];
  function renderEarningsChart(range = "30d") {
    const canvas = document.getElementById("earningsChart");
    if (!canvas) return;
    const data = EARN_DATASETS[range];
    document.getElementById("earnTotalDisplay").textContent = data.total;
    document.getElementById("earnPeriodLabel").textContent = data.label;
    const rect = canvas.parentElement.getBoundingClientRect();
    const w = Math.max(300, rect.width), h = 230, dpr = window.devicePixelRatio || 1;
    canvas.width = w * dpr; canvas.height = h * dpr;
    const ctx = canvas.getContext("2d"); ctx.scale(dpr, dpr);
    const pad = { top: 20, right: 16, bottom: 30, left: 46 };
    const cw = w - pad.left - pad.right, ch = h - pad.top - pad.bottom;
    const maxVal = Math.max(...data.values) * 1.15;
    ctx.clearRect(0, 0, w, h);

    ctx.font = "11px Inter, sans-serif"; ctx.fillStyle = "#64748b"; ctx.strokeStyle = "rgba(148, 163, 184, 0.12)";
    for (let i = 0; i <= 4; i++) {
      const y = pad.top + (ch / 4) * i;
      const val = (maxVal - (maxVal / 4) * i).toFixed(1);
      ctx.beginPath(); ctx.moveTo(pad.left, y); ctx.lineTo(w - pad.right, y); ctx.stroke();
      ctx.fillText("$" + val + "M", 4, y + 4);
    }

    const slot = cw / data.values.length, barW = Math.min(24, slot * 0.52);
    earnBars = [];
    data.values.forEach((v, i) => {
      const bh = (v / maxVal) * ch, x = pad.left + slot * i + (slot - barW) / 2, y = pad.top + ch - bh;
      const grad = ctx.createLinearGradient(x, y, x, pad.top + ch);
      grad.addColorStop(0, "#34d399"); grad.addColorStop(0.55, "#22d3ee"); grad.addColorStop(1, "#3b82f6");
      ctx.fillStyle = grad; ctx.beginPath(); ctx.roundRect(x, y, barW, bh, [6, 6, 0, 0]); ctx.fill();
      ctx.fillStyle = "#94a3b8"; ctx.textAlign = "center"; ctx.fillText(data.labels[i], x + barW / 2, h - 8);
      earnBars.push({ x, y, w: barW, h: bh, val: v, label: data.labels[i] });
    });
    ctx.textAlign = "left";
  }

  const convCanvas = document.getElementById("conversionChart"), convTip = document.getElementById("convTooltip");
  convCanvas.addEventListener("mousemove", (e) => {
    const rect = convCanvas.getBoundingClientRect(), mx = e.clientX - rect.left;
    let closest = null, minD = 32;
    convPoints.forEach(p => { const d = Math.abs(p.x - mx); if (d < minD) { minD = d; closest = p; } });
    if (closest) {
      convTip.innerHTML = `<strong>${closest.label}</strong><br>Conversions: <span class="cyan">${closest.val.toLocaleString()}</span><br>Leads: <span class="purple">${closest.valB.toLocaleString()}</span>`;
      convTip.style.left = closest.x + "px"; convTip.style.top = closest.y + "px"; convTip.style.opacity = "1";
    } else convTip.style.opacity = "0";
  });
  convCanvas.addEventListener("mouseleave", () => (convTip.style.opacity = "0"));

  const earnCanvas = document.getElementById("earningsChart"), earnTip = document.getElementById("earnTooltip");
  earnCanvas.addEventListener("mousemove", (e) => {
    const rect = earnCanvas.getBoundingClientRect(), mx = e.clientX - rect.left;
    const hit = earnBars.find(b => mx >= b.x - 6 && mx <= b.x + b.w + 6);
    if (hit) {
      earnTip.innerHTML = `<strong>${hit.label}</strong><br>Payouts: <span class="green">$${hit.val.toFixed(2)}M</span>`;
      earnTip.style.left = (hit.x + hit.w / 2) + "px"; earnTip.style.top = hit.y + "px"; earnTip.style.opacity = "1";
    } else earnTip.style.opacity = "0";
  });
  earnCanvas.addEventListener("mouseleave", () => (earnTip.style.opacity = "0"));

  document.getElementById("convRangeSelect").addEventListener("change", e => renderConversionChart(e.target.value));
  document.getElementById("earnRangeSelect").addEventListener("change", e => renderEarningsChart(e.target.value));
  window.addEventListener("resize", () => {
    renderConversionChart(document.getElementById("convRangeSelect").value);
    renderEarningsChart(document.getElementById("earnRangeSelect").value);
  });
  renderConversionChart("7d");
  renderEarningsChart("30d");

  function getOfferBannerSVG(art) {
    const arts = {
      crypto: `<svg viewBox="0 0 400 160" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="gCrypto" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0f2942"/><stop offset="100%" stop-color="#071321"/></linearGradient></defs><rect width="400" height="160" fill="url(#gCrypto)"/><polyline points="0,125 65,98 115,112 180,62 245,84 315,38 400,52" fill="none" stroke="#22d3ee" stroke-width="3" opacity="0.7"/><circle cx="200" cy="80" r="46" fill="rgba(251,191,36,0.16)" stroke="#fbbf24" stroke-width="2.5"/><text x="200" y="96" text-anchor="middle" fill="#fbbf24" font-size="44" font-weight="800" font-family="sans-serif">₿</text></svg>`,
      gaming: `<svg viewBox="0 0 400 160" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="gGame" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#2e1065"/><stop offset="100%" stop-color="#0f172a"/></linearGradient></defs><rect width="400" height="160" fill="url(#gGame)"/><circle cx="90" cy="40" r="55" fill="#a855f7" opacity="0.22"/><circle cx="320" cy="120" r="70" fill="#22d3ee" opacity="0.18"/><rect x="135" y="45" width="130" height="72" rx="22" fill="rgba(15,23,42,0.85)" stroke="#a855f7" stroke-width="2.5"/><circle cx="172" cy="81" r="12" fill="#22d3ee" opacity="0.8"/><circle cx="228" cy="73" r="6" fill="#f472b6"/><circle cx="242" cy="86" r="6" fill="#34d399"/></svg>`,
      ecommerce: `<svg viewBox="0 0 400 160" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="gEcom" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#1e293b"/><stop offset="100%" stop-color="#312e81"/></linearGradient></defs><rect width="400" height="160" fill="url(#gEcom)"/><rect x="120" y="34" width="160" height="92" rx="14" fill="rgba(255,255,255,0.08)" stroke="#38bdf8" stroke-width="2"/><rect x="140" y="54" width="52" height="52" rx="8" fill="#34d399" opacity="0.85"/><rect x="206" y="58" width="58" height="12" rx="4" fill="#e2e8f0" opacity="0.8"/><rect x="206" y="78" width="40" height="10" rx="4" fill="#38bdf8" opacity="0.7"/></svg>`,
      leadgen: `<svg viewBox="0 0 400 160" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="gLead" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#064e3b"/><stop offset="100%" stop-color="#0f172a"/></linearGradient></defs><rect width="400" height="160" fill="url(#gLead)"/><circle cx="200" cy="80" r="44" fill="rgba(52,211,153,0.2)" stroke="#34d399" stroke-width="2.5"/><path d="M182 82 L195 95 L222 65" fill="none" stroke="#34d399" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
      fintech: `<svg viewBox="0 0 400 160" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="gFin" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#172554"/><stop offset="100%" stop-color="#020617"/></linearGradient></defs><rect width="400" height="160" fill="url(#gFin)"/><rect x="115" y="42" width="170" height="82" rx="12" fill="rgba(59,130,246,0.25)" stroke="#60a5fa" stroke-width="2"/><rect x="135" y="64" width="32" height="22" rx="4" fill="#fbbf24"/><line x1="135" y1="104" x2="255" y2="104" stroke="#93c5fd" stroke-width="4" stroke-linecap="round"/></svg>`,
      vpn: `<svg viewBox="0 0 400 160" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="gVpn" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0c4a6e"/><stop offset="100%" stop-color="#090d1a"/></linearGradient></defs><rect width="400" height="160" fill="url(#gVpn)"/><path d="M200 28 L250 48 V86 C250 116 226 134 200 144 C174 134 150 116 150 86 V48 Z" fill="rgba(56,189,248,0.2)" stroke="#38bdf8" stroke-width="2.5"/><rect x="184" y="76" width="32" height="28" rx="6" fill="#38bdf8"/><path d="M190 76 V66 C190 60 210 60 210 66 V76" fill="none" stroke="#e0f2fe" stroke-width="3.5"/></svg>`
    };
    return arts[art] || arts.crypto;
  }

  let activeCat = "All";
  const offersGrid = document.getElementById("offersGrid");

  function renderOffers() {
    const query = document.getElementById("offerSearch").value.trim().toLowerCase();
    const sortBy = document.getElementById("offerSort").value;
    let list = OFFERS.filter(o => {
      const matchCat = activeCat === "All" || o.category === activeCat;
      const matchQuery = !query || o.name.toLowerCase().includes(query) || o.category.toLowerCase().includes(query) || o.geos.some(g => g.toLowerCase().includes(query));
      return matchCat && matchQuery;
    });

    if (sortBy === "payout") list.sort((a, b) => b.payout - a.payout);
    if (sortBy === "epc") list.sort((a, b) => b.epc - a.epc);
    if (sortBy === "cr") list.sort((a, b) => b.cr - a.cr);

    if (list.length === 0) {
      offersGrid.innerHTML = `<div class="glass-card" style="grid-column:1/-1;padding:34px;text-align:center;color:#94a3b8;">No offers match your filter. Try clearing the search or selecting "All Offers".</div>`;
      return;
    }

    offersGrid.innerHTML = list.map(o => {
      const isApplied = appliedOffers.includes(o.id);
      return `
        <article class="offer-card">
          <div class="offer-banner">${getOfferBannerSVG(o.art)}<span class="offer-hot-tag">${o.hot}</span></div>
          <div class="offer-body">
            <div class="offer-cat-row"><span class="dot dot-cyan"></span> ${o.category}</div>
            <div class="offer-sub-lbl">Offer Name • ${o.id}</div>
            <h3 class="offer-title">${o.name}</h3>
            <div class="offer-metrics">
              <div><span class="metric-lbl">Payout</span><span class="metric-val">${o.payoutLabel}</span></div>
              <div><span class="metric-lbl">EPC</span><span class="metric-val cyan">$${o.epc.toFixed(2)}</span></div>
            </div>
            <div class="offer-geo-row"><span>${o.geoFlags}</span><span class="cr-badge">${o.cr.toFixed(1)}% CR</span></div>
            <button class="btn-apply-offer ${isApplied ? "applied" : ""}" data-offer-id="${o.id}">${isApplied ? "✓ ACTIVE — GET LINK" : "APPLY NOW"}</button>
          </div>
        </article>`;
    }).join("");

    offersGrid.querySelectorAll(".btn-apply-offer").forEach(btn => {
      btn.addEventListener("click", () => openOfferModal(btn.dataset.offerId));
    });
  }

  document.querySelectorAll("#categoryPills .pill-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#categoryPills .pill-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active"); activeCat = btn.dataset.cat; renderOffers();
    });
  });

  document.getElementById("offerSearch").addEventListener("input", renderOffers);
  document.getElementById("offerSort").addEventListener("change", renderOffers);
  document.querySelectorAll("[data-filter-cat]").forEach(link => {
    link.addEventListener("click", () => {
      const cat = link.dataset.filterCat; activeCat = cat;
      document.querySelectorAll("#categoryPills .pill-btn").forEach(b => b.classList.toggle("active", b.dataset.cat === cat));
      renderOffers();
    });
  });
  renderOffers();

  function renderBenefits(role = "publishers") {
    const grid = document.getElementById("benefitsGrid");
    grid.innerHTML = BENEFITS_DATA[role].map(item => `
      <div class="glass-card benefit-card">
        <div class="benefit-icon">${item.icon}</div>
        <div><h3>${item.title}</h3><p>${item.desc}</p></div>
      </div>`).join("");
  }

  document.querySelectorAll("#roleToggle .role-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#roleToggle .role-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active"); renderBenefits(btn.dataset.role);
    });
  });

  document.querySelectorAll("[data-role-tab]").forEach(link => {
    link.addEventListener("click", () => {
      const role = link.dataset.roleTab;
      document.querySelectorAll("#roleToggle .role-btn").forEach(b => b.classList.toggle("active", b.dataset.role === role));
      renderBenefits(role);
    });
  });
  renderBenefits("publishers");

  document.querySelectorAll(".tools-tabs .pill-btn").forEach(btn => btn.addEventListener("click", () => switchTool(btn.dataset.tool)));
  document.querySelectorAll("[data-tool-tab]").forEach(link => link.addEventListener("click", () => switchTool(link.dataset.toolTab)));

  function switchTool(toolName) {
    document.querySelectorAll(".tools-tabs .pill-btn").forEach(b => b.classList.toggle("active", b.dataset.tool === toolName));
    document.querySelectorAll(".tool-panel").forEach(p => p.classList.toggle("active", p.id === "tool-" + toolName));
  }

  function updateCalculator() {
    const clicks = parseFloat(document.getElementById("calcClicks").value);
    const cr = parseFloat(document.getElementById("calcCR").value);
    const payout = parseFloat(document.getElementById("calcPayout").value);
    const cpc = parseFloat(document.getElementById("calcCPC").value);
    document.getElementById("lblClicks").textContent = clicks.toLocaleString();
    document.getElementById("lblCR").textContent = cr.toFixed(1) + "%";
    document.getElementById("lblPayout").textContent = "$" + payout.toFixed(2);
    document.getElementById("lblCPC").textContent = "$" + cpc.toFixed(2);

    const conversions = clicks * (cr / 100);
    const revenue = conversions * payout;
    const cost = clicks * cpc;
    const profit = revenue - cost;
    const epc = revenue / clicks;
    const roi = cost > 0 ? (profit / cost) * 100 : 0;

    document.getElementById("resRevenue").textContent = "$" + revenue.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const profEl = document.getElementById("resProfit");
    profEl.textContent = (profit >= 0 ? "$" : "-$") + Math.abs(profit).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    profEl.style.color = profit >= 0 ? "#34d399" : "#f87171";
    document.getElementById("resEPC").textContent = "$" + epc.toFixed(2);
    document.getElementById("resROI").textContent = (roi >= 0 ? "+" : "") + roi.toFixed(1) + "%";
  }

  ["calcClicks", "calcCR", "calcPayout", "calcCPC"].forEach(id => document.getElementById(id).addEventListener("input", updateCalculator));
  updateCalculator();

  function updatePostback() {
    const tracker = document.getElementById("pbTracker").value;
    const base = document.getElementById("pbBaseUrl").value.trim() || "https://track.yourmedia.com/postback";
    const templates = {
      voluum: `${base}?cid={click_id}&payout={payout}&txid={tx_id}`,
      redtrack: `${base}?clickid={click_id}&sum={payout}&sub1={sub1}`,
      binom: `${base}?cnv_id={click_id}&payout={payout}&cnv_status={status}`,
      custom: `${base}?click_id={click_id}&payout={payout}&offer_id={offer_id}&sub1={sub1}`
    };
    document.getElementById("pbOutput").textContent = templates[tracker];
  }
  document.getElementById("pbTracker").addEventListener("change", updatePostback);
  document.getElementById("pbBaseUrl").addEventListener("input", updatePostback);
  document.getElementById("btnCopyPb").addEventListener("click", () => {
    navigator.clipboard?.writeText(document.getElementById("pbOutput").textContent);
    showToast("S2S Postback URL copied to clipboard!");
  });

  function openModal(id) { document.getElementById(id).classList.add("open"); document.getElementById(id).setAttribute("aria-hidden", "false"); }
  function closeModal(id) { document.getElementById(id).classList.remove("open"); document.getElementById(id).setAttribute("aria-hidden", "true"); }

  document.querySelectorAll("[data-close-modal]").forEach(btn => btn.addEventListener("click", () => closeModal(btn.dataset.closeModal)));
  document.querySelectorAll(".modal-backdrop").forEach(bg => bg.addEventListener("click", (e) => { if (e.target === bg) closeModal(bg.id); }));

  function openOfferModal(offerId) {
    const offer = OFFERS.find(o => o.id === offerId);
    if (!offer) return;
    const isApplied = appliedOffers.includes(offer.id);
    const trackingUrl = `https://go.advenu.network/click?oid=${offer.id}&pid=48291&sub1={sub1}`;

    document.getElementById("offerModalBody").innerHTML = `
      <span class="ticker-badge">${offer.category.toUpperCase()} • ${offer.id}</span>
      <h3 style="margin:8px 0 8px;font-size:1.35rem;">${offer.name}</h3>
      <p style="color:#94a3b8;font-size:0.9rem;margin-bottom:16px;">${offer.desc}</p>
      <div class="offer-metrics" style="margin-bottom:14px;">
        <div><span class="metric-lbl">Payout</span><span class="metric-val">${offer.payoutLabel}</span></div>
        <div><span class="metric-lbl">Avg. EPC / CR</span><span class="metric-val cyan">$${offer.epc.toFixed(2)} / ${offer.cr}%</span></div>
      </div>
      <p style="font-size:0.84rem;color:#94a3b8;margin-bottom:6px;"><strong>Accepted Geos:</strong> ${offer.geoFlags}</p>
      <p style="font-size:0.84rem;color:#94a3b8;margin-bottom:18px;"><strong>Allowed Traffic:</strong> ${offer.allowedTraffic}</p>
      ${isApplied ? `
        <div class="input-group">
          <label>Your Active Tracking Link</label>
          <div class="code-copy-box">
            <code id="modalTrackLink">${trackingUrl}</code>
            <button class="btn-gradient btn-sm" id="btnCopyTrack" type="button">Copy Link</button>
          </div>
        </div>
      ` : `<button class="btn-gradient full btn-lg" id="btnConfirmApply" type="button">Instant Approve &amp; Generate Tracking Link</button>`}
    `;
    openModal("offerModal");

    const confirmBtn = document.getElementById("btnConfirmApply");
    if (confirmBtn) {
      confirmBtn.addEventListener("click", () => {
        if (!appliedOffers.includes(offer.id)) {
          appliedOffers.push(offer.id);
          localStorage.setItem("advenu_applied_offers", JSON.stringify(appliedOffers));
        }
        renderOffers();
        showToast(`Approved for ${offer.name}! Tracking link generated.`);
        openOfferModal(offer.id);
      });
    }

    const copyBtn = document.getElementById("btnCopyTrack");
    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        navigator.clipboard?.writeText(trackingUrl);
        showToast("Tracking link copied to clipboard!");
      });
    }
  }

  function setAuthMode(mode) {
    document.querySelectorAll(".auth-tab").forEach(t => t.classList.toggle("active", t.dataset.authMode === mode));
    const isSignup = mode !== "login";
    document.getElementById("nameFieldWrap").style.display = isSignup ? "block" : "none";
    document.getElementById("trafficFieldWrap").style.display = mode === "signup" ? "block" : "none";
    if (mode === "login") {
      document.getElementById("authTitle").textContent = "Welcome Back to ADVENU";
      document.getElementById("authSub").textContent = "Access your live tracking links, payouts, and real-time conversion stats.";
      document.getElementById("authSubmitBtn").textContent = "Sign In to Portal";
    } else if (mode === "signup") {
      document.getElementById("authTitle").textContent = "Create Publisher Account";
      document.getElementById("authSub").textContent = "Instant approval to 3,250+ high-converting CPA offers.";
      document.getElementById("authSubmitBtn").textContent = "Create Free Account";
    } else {
      document.getElementById("authTitle").textContent = "Advertiser Onboarding";
      document.getElementById("authSub").textContent = "Scale your brand globally with fraud-free CPA acquisition.";
      document.getElementById("authSubmitBtn").textContent = "Request Advertiser Access";
    }
  }

  document.querySelectorAll("[data-open-auth]").forEach(btn => {
    btn.addEventListener("click", (e) => { e.preventDefault(); setAuthMode(btn.dataset.openAuth); openModal("authModal"); });
  });
  document.querySelectorAll(".auth-tab").forEach(tab => tab.addEventListener("click", () => setAuthMode(tab.dataset.authMode)));

  document.getElementById("authForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("authEmail").value.trim();
    const name = document.getElementById("authName").value.trim() || email.split("@")[0];
    currentUser = { name, email };
    localStorage.setItem("advenu_user", JSON.stringify(currentUser));
    document.getElementById("btnDashboardNav").style.display = "inline-flex";
    closeModal("authModal");
    showToast(`Welcome, ${name}! Opening your Publisher Portal...`);
    openDashboard();
  });

  function openDashboard() {
    document.getElementById("dashWelcome").textContent = currentUser ? `Welcome, ${currentUser.name}` : "Demo Publisher Workspace (ID #48291)";
    const tbody = document.getElementById("dashOffersBody");
    const activeList = OFFERS.filter(o => appliedOffers.includes(o.id));
    tbody.innerHTML = activeList.map(o => {
      const link = `https://go.advenu.network/click?oid=${o.id}&pid=48291`;
      return `<tr><td><strong>${o.name}</strong></td><td>${o.category}</td><td class="cyan">${o.payoutLabel}</td><td><span class="status-pill">Approved</span></td><td><button class="btn-outline btn-sm copy-dash-link" data-link="${link}">Copy Link</button></td></tr>`;
    }).join("");

    tbody.querySelectorAll(".copy-dash-link").forEach(btn => {
      btn.addEventListener("click", () => { navigator.clipboard?.writeText(btn.dataset.link); showToast("Offer tracking link copied!"); });
    });
    openModal("dashboardModal");
  }

  document.querySelectorAll("[data-open-dashboard]").forEach(btn => btn.addEventListener("click", (e) => { e.preventDefault(); openDashboard(); }));
  if (currentUser) document.getElementById("btnDashboardNav").style.display = "inline-flex";

  const mobileBtn = document.getElementById("mobileMenuBtn"), navLinks = document.getElementById("navLinks");
  mobileBtn.addEventListener("click", () => navLinks.classList.toggle("mobile-open"));
  navLinks.querySelectorAll("a").forEach(a => a.addEventListener("click", () => navLinks.classList.remove("mobile-open")));
});

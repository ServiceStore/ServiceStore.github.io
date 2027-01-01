/* =====================================================================
   SERVICE STORE — catalog.js
   Loads the products/sections you edit in admin.html.
   - Firebase connected: saved online, every visitor sees your changes.
   - Not connected (DEMO): saved only in this browser, for trying it out.
   If nothing was saved yet, the store uses data.js as it is.
   ===================================================================== */
const Catalog = (() => {
  const live = !!(SETTINGS.firebase && SETTINGS.firebase.apiKey);
  const LS = {
    get(k){ try { return JSON.parse(localStorage.getItem(k)); } catch(e){ return null; } },
    set(k,v){ try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch(e){ return false; } },
    del(k){ try { localStorage.removeItem(k); } catch(e){} },
  };
  const copy = o => JSON.parse(JSON.stringify(o));
  const snapshot = () => ({
    categories: Object.entries(CATEGORIES).map(([key, c]) => ({ key, ...copy(c) })),
    products: copy(PRODUCTS),
    hero: [...SETTINGS.heroProducts],
  });
  const ORIGINAL = snapshot();          // data.js exactly as written

  /* Products marked isNew in data.js are added to a catalog saved earlier in the store manager,
     unless the manager already knew them (cat.known), so deleting one there keeps it deleted. */
  function mergeNew(cat){
    const have = new Set(cat.products.map(p => p.id)), known = new Set(cat.known || []);
    const haveCat = new Set(cat.categories.map(c => c.key)), knownCat = new Set(cat.knownCats || []);
    ORIGINAL.categories.filter(c => c.isNew && !haveCat.has(c.key) && !knownCat.has(c.key)).forEach(c => {
      const i = ORIGINAL.categories.indexOf(c), prev = ORIGINAL.categories.slice(0, i).reverse().find(o => haveCat.has(o.key));
      const at = prev ? cat.categories.findIndex(o => o.key === prev.key) + 1 : cat.categories.length;
      cat.categories.splice(at, 0, copy(c)); haveCat.add(c.key);
    });
    ORIGINAL.products.filter(p => p.isNew && haveCat.has(p.cat) && !have.has(p.id) && !known.has(p.id)).forEach(p => {
      let at = -1; cat.products.forEach((q, i) => { if(q.cat === p.cat) at = i; });
      cat.products.splice(at < 0 ? cat.products.length : at + 1, 0, copy(p));
    });
    /* Pictures re-made in data.js (imgFix number went up) replace older saved pictures */
    ORIGINAL.products.filter(p => p.imgFix).forEach(p => {
      const q = cat.products.find(x => x.id === p.id);
      if(q && (q.imgFix || 0) < p.imgFix){ q.image = p.image; q.imgFix = p.imgFix; if(p.alt) q.alt = p.alt; if(p.wide) q.wide = true; }
    });
    /* Prices changed in data.js (priceFix number went up) replace older saved prices and names */
    ORIGINAL.products.filter(p => p.priceFix).forEach(p => {
      const q = cat.products.find(x => x.id === p.id);
      if(q && (q.priceFix || 0) < p.priceFix){ q.options = copy(p.options); q.name = copy(p.name); q.label = p.label; q.priceFix = p.priceFix; }
    });
    /* Xbox games no longer show the "one console" label */
    cat.products.filter(x => x.cat === "xbox").forEach(x => {
      if(x.note && /console/i.test(x.note.en || "")) delete x.note;
      if(x.desc) for(const k of Object.keys(x.desc)) x.desc[k] = String(x.desc[k])
        .replace(" For one Xbox console only.", "").replace(" تەنها بۆ یەک کۆنسۆڵی ئێکس بۆکس.", "").replace(" لجهاز إكس بوكس واحد فقط.", "");
    });
    /* Xbox games: "Full game" wording replaced by "bought for your personal account" */
    const OLD_TXT = ["Full game for Xbox.", "یاری تەواو بۆ ئێکس بۆکس.", "اللعبة كاملة لإكس بوكس."], OLD_LBL = ["Full game", "یاری تەواو", "اللعبة كاملة"];
    const NEW_D = ORIGINAL.products.find(p => p.cat === "xbox" && p.isNew), NEW_L = NEW_D && NEW_D.options[0].label;
    if(NEW_D) cat.products.filter(x => x.cat === "xbox").forEach(x => {
      if(x.desc && OLD_TXT.includes(String(x.desc.en || x.desc.ckb).trim())) x.desc = copy(NEW_D.desc);
      (x.options || []).forEach(o => { if(o.label && OLD_LBL.includes(o.label.en || o.label.ckb)) o.label = copy(NEW_L); });
    });
    /* Games added by flyer 63 are always added, even if the saved catalog skipped them */
    ["gta-6", "gta-6-ultimate", "sniper-elite-2", "bully-gta4", "sniper-elite-4"].forEach(id => {
      const p = ORIGINAL.products.find(x => x.id === id);
      if(p && !cat.products.some(q => q.id === id)){
        let at = -1; cat.products.forEach((q, i) => { if(q.cat === "xbox") at = i; });
        cat.products.splice(at < 0 ? cat.products.length : at + 1, 0, copy(p));
      }
    });
    /* Prices set by the owner (Dec 18): always applied, even over a saved catalog */
    const FORCE_PRICE = { bf6: 26000, fc27: 40000 };
    cat.products.forEach(x => { if(/^(bf\d+|fc\d+)$/.test(x.id)) x.dealEnd = "2027-01-06T10:00:00Z"; });
    cat.products.forEach(x => { if(FORCE_PRICE[x.id]) (x.options || []).forEach(o => { o.price = FORCE_PRICE[x.id]; delete o.old; }); });
    /* Xbox Store deal end dates always come from data.js */
    ORIGINAL.products.forEach(p => {
      const q = cat.products.find(x => x.id === p.id);
      if(q){ if(p.dealEnd) q.dealEnd = p.dealEnd; else delete q.dealEnd; }
    });
    /* Xbox section text no longer names Battlefield / FC */
    const xc = cat.categories.find(c => c.key === "xbox"), xo = ORIGINAL.categories.find(c => c.key === "xbox");
    if(xc && xo && xc.tag && /Battlefield/.test(xc.tag.en || "")) xc.tag = copy(xo.tag);
    /* One-time: new Netflix prices (Dec 2026) */
    if((cat.fixes || 0) < 6){
      const nf = cat.products.find(x => x.id === "netflix"), src = ORIGINAL.products.find(x => x.id === "netflix");
      if(nf && src){
        const byLabel = {}; src.options.forEach(o => byLabel[o.label.en] = o.price);
        let hit = 0;
        (nf.options || []).forEach(o => { const p = o.label && byLabel[o.label.en]; if(p){ o.price = p; delete o.old; hit++; } });
        if(!hit) nf.options = copy(src.options);
      }
    }
    /* One-time: the Battlefield and FC 27 deal is over */
    if((cat.fixes || 0) < 5){
      cat.products.filter(x => /^(bf1|bf4|bf5|bf2042|bf6|fc27)$/.test(x.id)).forEach(x => (x.options || []).forEach(o => delete o.old));
    }
    /* One-time (Dec 11): new weekly specials order, Game Pass Ultimate 1 month = 8,000 */
    if((cat.fixes || 0) < 7){
      cat.hero = [...ORIGINAL.hero];
      const gp = cat.products.find(x => x.id === "gp-ultimate");
      if(gp) (gp.options || []).forEach(o => { if(o.label && o.label.en === "1 Month"){ o.price = 8000; delete o.old; } });
    }
    /* One-time (Dec 11): 3-in-1 offer first in weekly specials, Kurdish "3 packages" label */
    if((cat.fixes || 0) < 8){
      cat.hero = [...ORIGINAL.hero];
      const b = cat.products.find(x => x.id === "bundle-streaming"), bs = ORIGINAL.products.find(x => x.id === "bundle-streaming");
      if(b && bs){ b.note = copy(bs.note); b.image = bs.image; b.platform = bs.platform; }
    }
    /* One-time (Dec 11): new best-sellers order; shared-account option for ChatGPT Plus and Claude Pro */
    if((cat.fixes || 0) < 9){
      ["netflix","gp-ultimate","chatgpt-plus","fn-gift-1600","shahid","spotify","pubg-uc","freefire","fn-gift-800","bundle-streaming"].forEach(id => {
        const x = cat.products.find(q => q.id === id), s = ORIGINAL.products.find(q => q.id === id);
        if(x && s) x.sold = s.sold;
      });
      ["chatgpt-plus","claude-pro"].forEach(id => {
        const x = cat.products.find(q => q.id === id), s = ORIGINAL.products.find(q => q.id === id);
        if(x && s && !(x.options || []).some(o => o.label && String(o.label.en).startsWith("Shared account"))) x.options = [copy(s.options[0]), ...(x.options || [])];
      });
    }
    /* One-time (Dec 11): account types and text for ChatGPT and Claude */
    if((cat.fixes || 0) < 11){
      ["chatgpt-plus","claude-pro"].forEach(id => {
        const x = cat.products.find(q => q.id === id), s = ORIGINAL.products.find(q => q.id === id);
        if(x && s){ x.desc = copy(s.desc); x.options = copy(s.options); }
      });
    }
    /* One-time (Dec 11): Gemini Pro on your personal email, new prices and features */
    if((cat.fixes || 0) < 12){
      const x = cat.products.find(q => q.id === "gemini"), s = ORIGINAL.products.find(q => q.id === "gemini");
      if(x && s){ x.name = copy(s.name); x.desc = copy(s.desc); x.options = copy(s.options); delete x.note; }
    }
    /* One-time (Dec 11): Gemini Pro and Plus in one product; the picture follows the chosen plan */
    if((cat.fixes || 0) < 13){
      cat.products = cat.products.filter(q => q.id !== "gemini-plus");
      const x = cat.products.find(q => q.id === "gemini"), s = ORIGINAL.products.find(q => q.id === "gemini");
      if(x && s){ x.name = copy(s.name); x.desc = copy(s.desc); x.options = copy(s.options); x.image = s.image; delete x.note; }
    }
    /* One-time (Dec 11): each ChatGPT, Claude and Canva type has its own picture */
    if((cat.fixes || 0) < 14){
      ["chatgpt-plus","claude-pro","canva"].forEach(id => {
        const x = cat.products.find(q => q.id === id), s = ORIGINAL.products.find(q => q.id === id);
        if(!x || !s) return;
        const pic = {}; s.options.forEach(o => { if(o.image) pic[o.label.en] = o.image; });
        (x.options || []).forEach(o => { const im = o.label && pic[o.label.en]; if(im) o.image = im; });
      });
    }
    /* One-time (Dec 11): Gemini name that reads right in Kurdish and Arabic */
    if((cat.fixes || 0) < 15){
      const x = cat.products.find(q => q.id === "gemini"), s = ORIGINAL.products.find(q => q.id === "gemini");
      if(x && s) x.name = copy(s.name);
    }
    if((cat.fixes || 0) < 15) cat.fixes = 15;
    /* One-time (Dec 14): Fortnite section becomes "Game Currency & DLC", PUBG UC moves there; PC section renamed */
    if((cat.fixes || 0) < 16){
      ["fortnite","pc"].forEach(k => {
        const x = cat.categories.find(q => q.key === k), s = ORIGINAL.categories.find(q => q.key === k);
        if(x && s){ x.en = s.en; x.ckb = s.ckb; x.ar = s.ar; x.tag = copy(s.tag); }
      });
      const uc = cat.products.find(q => q.id === "pubg-uc"); if(uc) uc.cat = "fortnite";
    }
    if((cat.fixes || 0) < 16) cat.fixes = 16;
    /* One-time (Dec 14): coins icon for "Game Currency & DLC", "Gift Cards" name, "Laptop & PC Games" name */
    if((cat.fixes || 0) < 17){
      ["fortnite","pc","gift"].forEach(k => {
        const x = cat.categories.find(q => q.key === k), s = ORIGINAL.categories.find(q => q.key === k);
        if(x && s){ x.en = s.en; x.ckb = s.ckb; x.ar = s.ar; x.icon = s.icon; x.tag = copy(s.tag); }
      });
    }
    if((cat.fixes || 0) < 17) cat.fixes = 17;
    /* One-time (Dec 16): remove "share with up to 5 family members" from Gemini */
    if((cat.fixes || 0) < 18){
      const BAD = ["\\n• Share it with up to 5 family members", "\\n• دەتوانیت لەگەڵ ٥ کەسی خێزانەکەت هاوبەشی بکەیت", "\\n• مشاركته مع حتى ٥ من أفراد العائلة"]
        .map(b => b.replace("\\n", "\n"));
      const clean = d => { if(d && typeof d === "object") Object.keys(d).forEach(k => { if(typeof d[k] === "string") BAD.forEach(b => { d[k] = d[k].split(b).join(""); }); }); };
      const x = cat.products.find(q => q.id === "gemini");
      if(x){ clean(x.desc); (x.options || []).forEach(o => clean(o.desc)); }
    }
    if((cat.fixes || 0) < 18) cat.fixes = 18;
    /* One-time (Dec 21): Apple / iTunes gift card: no price shown, "message us for today's price" */
    if((cat.fixes || 0) < 19){
      const x = cat.products.find(q => q.id === "apple");
      if(x) x.askPrice = true;
    }
    if((cat.fixes || 0) < 19) cat.fixes = 19;
    /* One-time (Dec 23): clearer Kurdish for R6 / Minecraft / Gamertag (English game words); PUBG UC stays in DLC */
    if((cat.fixes || 0) < 20){
      const T20 = {"r6-credits-600": {"name": "Rainbow Six Siege · 600 Credits", "note": "Operators · Battle Pass · Skins", "desc": "• بۆ کردنەوەی کارەکتەری نوێ (Operators)\n• بۆ کڕینی Battle Pass\n• بۆ کڕینی Skin بۆ چەک و کارەکتەرەکان\nپێویستت بە یاری Rainbow Six Siege هەیە (یارییەکە لەگەڵیدا نییە).", "opt": "600 Credits"}, "r6-credits-1200": {"name": "Rainbow Six Siege · 1,200 Credits", "note": "Operators · Battle Pass · Skins", "desc": "• بۆ کردنەوەی کارەکتەری نوێ (Operators)\n• بۆ کڕینی Battle Pass\n• بۆ کڕینی Skin بۆ چەک و کارەکتەرەکان\nپێویستت بە یاری Rainbow Six Siege هەیە (یارییەکە لەگەڵیدا نییە).", "opt": "1,200 Credits"}, "r6-credits-3300": {"name": "Rainbow Six Siege · 3,300 Credits", "note": "Operators · Battle Pass · Skins", "desc": "• بۆ کردنەوەی کارەکتەری نوێ (Operators)\n• بۆ کڕینی Battle Pass\n• بۆ کڕینی Skin بۆ چەک و کارەکتەرەکان\nپێویستت بە یاری Rainbow Six Siege هەیە (یارییەکە لەگەڵیدا نییە).", "opt": "3,300 Credits"}, "mc-realms-plus": {"name": "Minecraft Realms Plus", "note": "Private server + 150+ packs", "desc": "• سێرڤەری تایبەتی خۆت (Realm) کە هەمیشە ئۆنلاینە\n• لەگەڵ تا 10 هاوڕێ پێکەوە یاری بکە، هاوڕێکانت بەخۆڕایی یاری دەکەن\n• زیاتر لە 150 Pack لە Marketplace (Worlds، Skins، Texture Packs)، هەموو مانگێک نوێ\nبۆ Minecraft Bedrock (Xbox، PC و مۆبایل)."}, "xbox-gamertag": {"name": "گۆڕینی ناوی Xbox (Gamertag)", "desc": "• ناوێکی نوێ بۆ Gamertag هەڵبژێرە، هەر ناوێک کە دەتەوێت\n• هەموو یاری، Achievements و هاوڕێکانت دەمێننەوە\n• ناوە نوێیەکەمان بۆ بنێرە، سەرەتا دڵنیا دەبینەوە کە بەردەستە"}};
      cat.products.forEach(q => {
        const t = T20[q.id]; if(!t) return;
        ["name","note","desc"].forEach(k => { if(t[k] && q[k] && typeof q[k] === "object") q[k].ckb = t[k]; });
        if(t.opt && q.options && q.options[0] && q.options[0].label && typeof q.options[0].label === "object") q.options[0].label.ckb = t.opt;
      });
    }
    if((cat.fixes || 0) < 20) cat.fixes = 20;
    /* One-time (Dec 26): section order: movies, Game Pass, AI first, then games, gift cards, VPN; own extra sections stay last */
    if((cat.fixes || 0) < 21){
      const ORD = ["all","movies","gamepass","psplus","ai","fortnite","xbox","pc","mobile","gift","vpn"];
      const pos = c => { const i = ORD.indexOf(c.key); return i < 0 ? ORD.length : i; };
      cat.categories.sort((a, b) => pos(a) - pos(b));
    }
    if((cat.fixes || 0) < 21) cat.fixes = 21;
    /* One-time (Dec 28): PlayStation Plus after Game Pass; Xbox games, PC games, then game currency & DLC after AI */
    if((cat.fixes || 0) < 22){
      const ORD = ["all","movies","gamepass","psplus","ai","xbox","pc","fortnite","mobile","gift","vpn"];
      const pos = c => { const i = ORD.indexOf(c.key); return i < 0 ? ORD.length : i; };
      cat.categories.sort((a, b) => pos(a) - pos(b));
    }
    if((cat.fixes || 0) < 22) cat.fixes = 22;
    /* One-time (Dec 28, owner's prices): iTunes prices are back, new Shahid prices, Xbox $1 card = 3,000 */
    if((cat.fixes || 0) < 23){
      ["apple","shahid"].forEach(id => {
        const x = cat.products.find(q => q.id === id), s = ORIGINAL.products.find(q => q.id === id);
        if(x && s){ x.options = copy(s.options); if(id === "apple") delete x.askPrice; }
      });
      const xb = cat.products.find(q => q.id === "xbox-card");
      if(xb) (xb.options || []).forEach(o => {
        const l = o.label && typeof o.label === "object" ? (o.label.en || o.label.ckb) : o.label;
        if(l === "$1"){ o.price = 3000; delete o.old; }
      });
    }
    if((cat.fixes || 0) < 23) cat.fixes = 23;
    /* One-time (Dec 28): VPN products move into "AI & More" (after Snapchat, so the home page shows them); the VPN section is gone */
    if((cat.fixes || 0) < 24){
      const VPN = ["surfshark","expressvpn","nordvpn"], isV = q => q.cat === "vpn" || (q.cat === "ai" && VPN.indexOf(q.id) >= 0);
      const v = cat.products.filter(isV), rest = cat.products.filter(q => !isV(q));
      let at = rest.findIndex(q => q.id === "snapchat-plus" && q.cat === "ai");
      if(at < 0) rest.forEach((q, i) => { if(q.cat === "ai") at = i; });
      v.forEach(q => q.cat = "ai");
      rest.splice(at < 0 ? rest.length : at + 1, 0, ...v);
      cat.products = rest;
      cat.categories = cat.categories.filter(q => q.key !== "vpn");
      const x = cat.categories.find(q => q.key === "ai"), s = ORIGINAL.categories.find(q => q.key === "ai");
      if(x && s && x.tag && x.tag.en === "ChatGPT, Claude, Gemini, Spotify and more") x.tag = copy(s.tag);
    }
    if((cat.fixes || 0) < 24) cat.fixes = 24;
    /* One-time (Dec 29): Cascadeur sits right after Gemini, so the home page shows it */
    if((cat.fixes || 0) < 25){
      const c = cat.products.find(q => q.id === "cascadeur"), g = cat.products.findIndex(q => q.id === "gemini");
      if(c && g >= 0){
        cat.products = cat.products.filter(q => q !== c);
        cat.products.splice(cat.products.findIndex(q => q.id === "gemini") + 1, 0, c);
      }
    }
    if((cat.fixes || 0) < 25) cat.fixes = 25;
    /* One-time (Dec 29): Tripo 3D sits right after Cascadeur, so the home page shows it */
    if((cat.fixes || 0) < 26){
      const t = cat.products.find(q => q.id === "tripo-3d");
      if(t && cat.products.some(q => q.id === "cascadeur")){
        cat.products = cat.products.filter(q => q !== t);
        cat.products.splice(cat.products.findIndex(q => q.id === "cascadeur") + 1, 0, t);
      }
    }
    if((cat.fixes || 0) < 26) cat.fixes = 26;
    /* One-time (Dec 29): coin pictures saved inside the options are separate files now */
    if((cat.fixes || 0) < 27){
      const m = cat.products.find(q => q.id === "marvel-rivals"), s = ORIGINAL.products.find(q => q.id === "marvel-rivals");
      if(m && s) (m.options || []).forEach(o => {
        const n = s.options.find(q => q.amt === o.amt);
        if(n && o.image && o.image.indexOf("data:") === 0) o.image = n.image;
      });
    }
    if((cat.fixes || 0) < 27) cat.fixes = 27;
    /* One-time (Dec 29): square pictures for Dead by Daylight, Rocket League and R6 Membership, so their cards look like the others */
    if((cat.fixes || 0) < 28){
      const sq = u => typeof u === "string" ? u.replace(/^((?:dbd-auric|rocket-league)-\d+|r6-membership)\.jpg$/, "$1-sq.jpg") : u;
      ["dbd-auric-cells","rocket-league-credits","r6-membership"].forEach(id => {
        const x = cat.products.find(q => q.id === id);
        if(!x) return;
        delete x.wide;
        if(x.image) x.image = sq(x.image);
        (x.options || []).forEach(o => { if(o.image) o.image = sq(o.image); });
      });
    }
    if((cat.fixes || 0) < 28) cat.fixes = 28;
    /* One-time (Dec 30, owner's price): Claude Pro Shared = 15,000 */
    if((cat.fixes || 0) < 29){
      const x = cat.products.find(q => q.id === "claude-pro");
      if(x) (x.options || []).forEach(o => {
        const l = o.label && typeof o.label === "object" ? o.label.en : o.label;
        if(l === "Pro Shared (1 Month)"){ o.price = 15000; delete o.old; }
      });
    }
    if((cat.fixes || 0) < 29) cat.fixes = 29;
    /* One-time (Jan 1): the gift section also sells social media coins: new name */
    if((cat.fixes || 0) < 30){
      const c = cat.categories.find(q => q.key === "gift"), s = ORIGINAL.categories.find(q => q.key === "gift");
      if(c && s){ c.en = s.en; c.ckb = s.ckb; c.ar = s.ar; c.tag = copy(s.tag); }
    }
    if((cat.fixes || 0) < 30) cat.fixes = 30;
    /* One-time (Jan 1): "کۆین" in Kurdish in the section name, and no "your own account" line under TikTok Coins */
    if((cat.fixes || 0) < 31){
      const c = cat.categories.find(q => q.key === "gift"), s = ORIGINAL.categories.find(q => q.key === "gift");
      if(c && s && c.ckb === "گیفت کارت و Coinی سۆشیال میدیا") c.ckb = s.ckb;
      const t = cat.products.find(q => q.id === "tiktok-coins");
      if(t && t.note && t.note.en === "To your own account") delete t.note;
    }
    if((cat.fixes || 0) < 31) cat.fixes = 31;
    return cat;
  }
  function apply(cat, images = {}){
    mergeNew(cat);
    const cats = cat.categories.filter(c => c.key);
    if(!cats.some(c => c.key === "all")) cats.unshift(ORIGINAL.categories.find(c => c.key === "all"));
    cats.sort((a, b) => (a.key === "all" ? -1 : b.key === "all" ? 1 : 0));
    Object.keys(CATEGORIES).forEach(k => delete CATEGORIES[k]);
    cats.forEach(({ key, ...rest }) => CATEGORIES[key] = rest);
    PRODUCTS.length = 0;
    cat.products.forEach(p => {
      p = copy(p);
      if(p.image && p.image.startsWith("db:")) p.image = images[p.image.slice(3)] || "";
      if(!p.image) delete p.image;
      PRODUCTS.push(p);
    });
    SETTINGS.heroProducts = cat.hero || [];
  }

  async function fetchSaved(){
    if(!live){
      const c = LS.get("demo_catalog");
      return c ? { cat: c, images: LS.get("demo_images") || {} } : null;
    }
    try {
      await ReviewStore.init();
      const db = firebase.firestore();
      const doc = await db.collection("catalog").doc("main").get();
      if(!doc.exists) return null;
      const images = {};
      (await db.collection("images").get()).forEach(d => images[d.id] = d.data().data);
      const saved = { cat: JSON.parse(doc.data().json), images };
      LS.set("live_catalog", saved) || LS.set("live_catalog", { cat: saved.cat, images: {} });
      return saved;
    } catch(err){
      /* slow or blocked network, or an old phone: use the copy saved on this phone last time */
      console.error("Catalog online:", err);
      return LS.get("live_catalog");
    }
  }

  async function load(){
    const saved = await fetchSaved();
    if(!saved) return false;
    apply(saved.cat, saved.images);
    return true;
  }

  /* newImages: { id: "data:image/jpeg;base64,..." }, removed: [id, ...] */
  async function save(cat, newImages, removed){
    cat.knownCats = [...new Set([...(cat.knownCats || []), ...ORIGINAL.categories.map(c => c.key)])];
    cat.known = [...new Set([...(cat.known || []), ...ORIGINAL.products.map(p => p.id)])];
    if(!live){
      const all = Object.assign(LS.get("demo_images") || {}, newImages);
      removed.forEach(id => delete all[id]);
      if(!LS.set("demo_images", all) || !LS.set("demo_catalog", cat)) throw new Error("This browser's storage is full.");
      return;
    }
    const db = firebase.firestore();
    for(const [id, data] of Object.entries(newImages)) await db.collection("images").doc(id).set({ data });
    for(const id of removed) await db.collection("images").doc(id).delete();
    await db.collection("catalog").doc("main").set({ json: JSON.stringify(cat), updatedAt: firebase.firestore.FieldValue.serverTimestamp() });
  }

  async function reset(){
    if(!live){ LS.del("demo_catalog"); LS.del("demo_images"); return; }
    const db = firebase.firestore();
    (await db.collection("images").get()).forEach(d => d.ref.delete());
    await db.collection("catalog").doc("main").delete();
  }

  return { live, load, fetchSaved, save, reset, mergeNew, original: () => copy(ORIGINAL) };
})();

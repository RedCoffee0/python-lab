"use client";

import { useEffect, useRef, useState } from "react";

type Language = "TH" | "EN";
type Category = "ALL" | "GREEN" | "ROAST" | "DRIP";

const content = {
  TH: {
    nav: ["ต้นทาง", "สายพันธุ์", "การแปรรูป", "ล็อตกาแฟ", "แนวคิด"],
    enter: "เข้าสู่สวนกาแฟ", skip: "ข้ามบทนำ", scroll: "เลื่อนเพื่อค้นพบ",
    eyebrow: "CHIANG MAI · THAILAND · SPECIALTY COFFEE",
    heroA: "BORN FROM", heroB: "THE", heroC: "DARK.",
    heroText: "ก่อนจะเป็นกาแฟหนึ่งแก้ว มันเคยเป็นผลเชอร์รี เป็นฤดูกาล เป็นมือของคนปลูก และเป็นการทดลองที่ไม่มีทางลัด",
    discover: "ค้นพบต้นกำเนิด", chapter: "บทที่",
    introLabel: "THE ORIGIN / 01", introTitle: "เรื่องราวไม่ได้เริ่มต้นที่โรงคั่ว", introBody: "แต่มันเริ่มจากต้นกาแฟ อากาศบนพื้นที่สูง ผลเชอร์รีที่สุกพอดี และการตัดสินใจเล็ก ๆ ที่ส่งผลต่อรสชาติในวันข้างหน้า",
    originKicker: "01 — THE LAND", originTitle: "ดิน น้ำ อากาศ และเวลา", originBody: "REd.Coffee เริ่มต้นจากการทำความเข้าใจวัตถุดิบที่มีอยู่จริงในมือเรา บันทึกสายพันธุ์ แหล่งปลูก ฤดูกาล และรายละเอียดของแต่ละล็อต โดยไม่เติมเรื่องราวที่ตรวจสอบไม่ได้",
    processKicker: "02 — THE CRAFT", processTitle: "ทุกขั้นตอนทิ้งร่องรอย", processBody: "คัดผลเชอร์รี · หมัก · ตาก · สีสาร · คัดเมล็ด · คั่ว เราต้องการทดลองอย่างมีระบบ วัดผล และบันทึกสิ่งที่เกิดขึ้นจริง ตั้งแต่ผลสดจนถึงเมล็ดกาแฟ",
    step1: "คัดผล", step2: "หมัก", step3: "ตาก", step4: "สีสาร", step5: "คั่ว",
    lotKicker: "03 — THE LOT", lotTitle: "ล็อตเล็ก แต่มีที่มา", lotBody: "เราเลือกทำในปริมาณที่ดูแลได้ แต่ละล็อตควรมีรหัส ประวัติการแปรรูป ปริมาณ และสถานะที่ชัดเจน เมื่อพร้อมจำหน่ายจึงค่อยเปิดรับคำสั่งซื้อ",
    collectionKicker: "04 — THE COLLECTION", collectionTitle: "จากสารกาแฟ สู่ประสบการณ์ในมือคุณ",
    collectionBody: "หมวดสินค้าที่กำลังพัฒนา ยังไม่มีสินค้าเปิดจำหน่ายในขณะนี้",
    all: "ทั้งหมด", green: "สารกาแฟ", roast: "เมล็ดคั่ว", drip: "ดริป",
    planned: "อยู่ในแผนพัฒนา", unavailable: "ยังไม่มีสินค้าเปิดจำหน่าย",
    transparency: "05 — NO FICTION", transparencyTitle: "เราไม่สร้างเรื่องให้เมล็ดกาแฟ", transparencyBody: "แหล่งปลูก สายพันธุ์ กระบวนการ และข้อมูลล็อต จะเผยแพร่เมื่อมีข้อมูลจริงและตรวจสอบได้ ความโปร่งใสไม่ใช่คำโฆษณา แต่เป็นวิธีทำงาน",
    ctaKicker: "FOLLOW THE NEXT HARVEST", ctaTitle: "ล็อตต่อไปจะเริ่มต้นเมื่อพร้อม", ctaBody: "ติดตามความคืบหน้าของ REd.Coffee และการทดลองจากสวนถึงเมล็ดกาแฟ",
    cta: "ดูแนวทางล็อตกาแฟ", modalTitle: "ล็อตกาแฟของ REd.Coffee", modalBody: "ขณะนี้ยังไม่มีล็อตที่เปิดรับจองหรือจำหน่าย หน้านี้จะแสดงรายละเอียดแหล่งที่มา กระบวนการ ปริมาณคงเหลือ และช่วงเวลาสั่งซื้อเมื่อมีข้อมูลยืนยันแล้ว", modalClose: "เข้าใจแล้ว",
    footer: "กาแฟมีต้นกำเนิด เรื่องราวก็เช่นกัน", back: "กลับขึ้นด้านบน",
    badge: "กำลังพัฒนา · ยังไม่เปิดจำหน่าย"
  },
  EN: {
    nav: ["Origin", "Varieties", "Process", "Coffee Lots", "Philosophy"],
    enter: "Enter the garden", skip: "Skip intro", scroll: "SCROLL TO DISCOVER",
    eyebrow: "CHIANG MAI · THAILAND · SPECIALTY COFFEE",
    heroA: "BORN FROM", heroB: "THE", heroC: "DARK.",
    heroText: "Before it becomes a cup of coffee, it is a cherry, a season, a grower's hands, and an experiment with no shortcuts.",
    discover: "Discover the origin", chapter: "CHAPTER",
    introLabel: "THE ORIGIN / 01", introTitle: "The story doesn't begin at the roastery.", introBody: "It begins with the coffee tree, the highland climate, a perfectly ripe cherry, and small decisions that shape what comes next.",
    originKicker: "01 — THE LAND", originTitle: "Soil, water, air, and time.", originBody: "REd.Coffee starts by understanding the material we actually have. We document varieties, growing places, seasons, and each lot without inventing details we cannot verify.",
    processKicker: "02 — THE CRAFT", processTitle: "Every step leaves a trace.", processBody: "Cherry selection · Fermentation · Drying · Milling · Sorting · Roasting. We experiment with intent, measure outcomes, and record what really happens from fresh cherry to coffee bean.",
    step1: "SELECT", step2: "FERMENT", step3: "DRY", step4: "MILL", step5: "ROAST",
    lotKicker: "03 — THE LOT", lotTitle: "Small lots. Clear origins.", lotBody: "We work at a scale we can care for. Every lot should have an ID, processing history, quantity, and clear status. Orders open only when a lot is ready.",
    collectionKicker: "04 — THE COLLECTION", collectionTitle: "From green coffee to a ritual in your hands.",
    collectionBody: "Product categories in development. Nothing is available for purchase yet.",
    all: "ALL", green: "GREEN", roast: "ROASTED", drip: "DRIP",
    planned: "IN DEVELOPMENT", unavailable: "NO PRODUCTS AVAILABLE FOR PURCHASE",
    transparency: "05 — NO FICTION", transparencyTitle: "We won't invent a story for a bean.", transparencyBody: "Origin, variety, process, and lot details will be published only when verified. Transparency is not a slogan. It is a way of working.",
    ctaKicker: "FOLLOW THE NEXT HARVEST", ctaTitle: "The next lot begins when it's ready.", ctaBody: "Follow REd.Coffee as we experiment from the garden to the green bean.",
    cta: "Explore our lot philosophy", modalTitle: "REd.Coffee lots", modalBody: "No coffee lots are currently open for reservation or sale. When verified, this space will show origin, processing, available quantity, and the order window.", modalClose: "Understood",
    footer: "Coffee has an origin. So does every story.", back: "BACK TO TOP",
    badge: "IN DEVELOPMENT · NOT FOR SALE"
  }
};

const varieties = [
  { name: "Catimor", group: "ARABICA", number: "01" },
  { name: "Typica", group: "ARABICA", number: "02" },
  { name: "Red Bourbon", group: "ARABICA", number: "03" },
  { name: "Yellow Bourbon", group: "ARABICA", number: "04" },
  { name: "Caturra", group: "ARABICA", number: "05" },
  { name: "Catuai", group: "ARABICA", number: "06" },
  { name: "Chumphon · Kan Yao", group: "ROBUSTA", number: "07" }
];

const products = [
  { id: "GREEN" as const, number: "01", title: "Green Coffee", subtitle: "Freshly processed · Traceable lots", image: "https://images.unsplash.com/photo-1559525839-b184a4d698c7?auto=format&fit=crop&w=1200&q=88" },
  { id: "ROAST" as const, number: "02", title: "Roasted Coffee", subtitle: "Light · Medium · Dark", image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&w=1200&q=88" },
  { id: "DRIP" as const, number: "03", title: "Drip Coffee", subtitle: "A little ritual, wherever you are", image: "https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&w=1200&q=88" }
];

export default function Home() {
  const [lang, setLang] = useState<Language>("TH");
  const [intro, setIntro] = useState(true);
  const [introClosing, setIntroClosing] = useState(false);
  const [menu, setMenu] = useState(false);
  const [modal, setModal] = useState(false);
  const [filter, setFilter] = useState<Category>("ALL");
  const [progress, setProgress] = useState(0);
  const scrollFrame = useRef<number | null>(null);
  const t = content[lang];

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? (window.scrollY / max) * 100 : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const nodes = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        entry.target.classList.toggle("is-visible", entry.isIntersecting);
      });
    }, { threshold: 0.16, rootMargin: "0px 0px -5% 0px" });
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = intro || modal ? "hidden" : "";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") { if (intro) setIntroClosing(true); setModal(false); setMenu(false); }
    };
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", onKey); };
  }, [intro, modal]);

  const dismissIntro = () => setIntroClosing(true);
  const closeIntroAfterFade = (event: React.TransitionEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget && introClosing) setIntro(false);
  };

  const closeMenu = (id: string) => {
    setMenu(false);
    const target = document.getElementById(id);
    if (!target) return;
    if (scrollFrame.current !== null) window.cancelAnimationFrame(scrollFrame.current);
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const startY = window.scrollY;
    const headerOffset = window.innerWidth <= 650 ? 94 : 112;
    const targetY = target.getBoundingClientRect().top + startY - headerOffset;
    if (reduceMotion) { window.scrollTo({ top: targetY, behavior: "instant" }); return; }
    const distance = targetY - startY;
    // Keep navigation deliberately slow: longer journeys receive more time.
    const duration = Math.min(7000, Math.max(3200, Math.abs(distance) * 1.15));
    const startTime = performance.now();
    const animateScroll = (now: number) => {
      const elapsed = Math.min((now - startTime) / duration, 1);
      const eased = elapsed < 0.5 ? 4 * elapsed * elapsed * elapsed : 1 - Math.pow(-2 * elapsed + 2, 3) / 2;
      window.scrollTo({ top: startY + distance * eased, behavior: "instant" });
      if (elapsed < 1) scrollFrame.current = window.requestAnimationFrame(animateScroll);
      else scrollFrame.current = null;
    };
    scrollFrame.current = window.requestAnimationFrame(animateScroll);
  };

  return (
    <main>
      <div className="announcement-bar">
        <span>{lang === "TH" ? "FIELD NOTE 001 — จากสวนกาแฟเชียงใหม่" : "FIELD NOTE 001 — FROM THE HIGHLANDS OF CHIANG MAI"}</span>
        <button onClick={() => closeMenu("origin")}>{lang === "TH" ? "สำรวจต้นกำเนิด" : "EXPLORE THE ORIGIN"} <span>↗</span></button>
      </div>
      <div className="reading-progress" style={{ transform: `scaleX(${progress / 100})` }} />
      <header className={progress > 0.2 ? "header header-scrolled" : "header"}>
        <a className="logo" href="#top" aria-label="REd.Coffee">REd<span>.</span><small>COFFEE</small></a>
        <nav id="main-navigation" className={menu ? "nav nav-open" : "nav"} aria-label="Main navigation">
          <button onClick={() => closeMenu("origin")}>{t.nav[0]}</button>
          <button onClick={() => closeMenu("varieties")}>{t.nav[1]}</button>
          <button onClick={() => closeMenu("process")}>{t.nav[2]}</button>
          <button onClick={() => closeMenu("lots")}>{t.nav[3]}</button>
          <button onClick={() => closeMenu("philosophy")}>{t.nav[4]}</button>
          <div className="nav-note"><span>REd.COFFEE / FIELD JOURNAL</span><p>{lang === "TH" ? "จากผลเชอร์รี สู่เมล็ดกาแฟ ทุกขั้นตอนมีที่มา" : "From cherry to coffee bean. Every step has an origin."}</p></div>
        </nav>
        <div className="header-tools">
          <button className="lang" onClick={() => setLang(lang === "TH" ? "EN" : "TH")}>{lang === "TH" ? "EN" : "TH"}</button>
          <button className="menu-button" onClick={() => setMenu(!menu)} aria-label="Toggle navigation" aria-expanded={menu} aria-controls="main-navigation"><span/><span/></button>
        </div>
      </header>

      <section className="hero" id="top">
        <div className="hero-bg" />
        <div className="hero-shade" />
        <div className="hero-content">
          <p className="eyebrow">{t.eyebrow}</p>
          <h1><span>{t.heroA}</span><span>{t.heroB}</span><em>{t.heroC}</em></h1>
          <p className="hero-description">{t.heroText}</p>
          <button className="underlink underlink-light" onClick={() => closeMenu("origin")}>{t.discover}<span>↘</span></button>
        </div>
        <div className="hero-coordinate">18°47&apos;N / 98°59&apos;E<br/>FIELD NOTES — 001</div>
        <div className="hero-bottom"><span>{t.scroll}</span><i/><span>01 / 05</span></div>
      </section>

      <section className="opening section-light" id="origin">
        <div className="opening-top" data-reveal><span>{t.introLabel}</span><span>REd.COFFEE — FIELD JOURNAL</span></div>
        <div className="opening-grid">
          <h2 data-reveal>{t.introTitle}</h2>
          <div className="opening-aside" data-reveal><b>R.</b><p>{t.introBody}</p></div>
        </div>
        <div className="opening-image" data-reveal><span>THE LAND BEFORE THE CUP</span></div>
      </section>

      <section className="origin-story">
        <div className="origin-image" role="img" aria-label="Coffee growing landscape" />
        <div className="origin-text" data-reveal>
          <p className="kicker">{t.originKicker}</p>
          <h2>{t.originTitle}</h2>
          <p>{t.originBody}</p>
          <span className="side-note">ORIGIN / SEASON / PEOPLE</span>
        </div>
      </section>

      <section className="variety-index section-dark" id="varieties">
        <div className="variety-heading" data-reveal>
          <div><p className="kicker">FIELD INDEX / 001</p><h2>{lang === "TH" ? "สายพันธุ์ที่อยู่ในมือเรา" : "Varieties in our hands."}</h2></div>
          <p>{lang === "TH" ? "บันทึกสายพันธุ์ที่มีอยู่ในปัจจุบัน โดยยังไม่ใส่รายละเอียดรสชาติหรือข้อมูลแหล่งปลูกที่ยังไม่ได้ตรวจสอบ" : "A record of varieties currently on hand. Tasting notes and origin details will be added only after verification."}</p>
        </div>
        <div className="variety-grid">
          {varieties.map((item) => <article className="variety-card" data-reveal key={item.number}>
            <span className="variety-number">{item.number} / 07</span>
            <div className="variety-orbit"><i /></div>
            <p>{item.group}</p><h3>{item.name}</h3>
            <span className="variety-mark">REd. / FIELD RECORD</span>
          </article>)}
        </div>
        <div className="variety-foot"><span>CHIANG MAI · THAILAND</span><span>DOCUMENTED, NOT ASSUMED.</span></div>
      </section>

      <section className="process section-dark" id="process">
        <div className="process-intro" data-reveal><p className="kicker">{t.processKicker}</p><h2>{t.processTitle}</h2><p>{t.processBody}</p></div>
        <div className="process-stage" data-reveal>
          <div className="process-photo" />
          <div className="process-list">
            {[t.step1,t.step2,t.step3,t.step4,t.step5].map((step,i)=><div className="process-item" key={step}><span>0{i+1}</span><b>{step}</b><i>↗</i></div>)}
          </div>
        </div>
        <div className="process-caption">FROM CHERRY TO CHARACTER — EVERY DETAIL MATTERS.</div>
      </section>

      <section className="lot-section" id="lots">
        <div className="lot-photo" />
        <div className="lot-copy" data-reveal><p className="kicker">{t.lotKicker}</p><h2>{t.lotTitle}</h2><p>{t.lotBody}</p><button className="underlink underlink-light" onClick={() => setModal(true)}>{t.cta}<span>↗</span></button></div>
        <div className="lot-stamp">LOT<br/>TRACE<br/>R.</div>
      </section>

      <section className="collection section-light">
        <div className="collection-heading" data-reveal><div><p className="kicker">{t.collectionKicker}</p><h2>{t.collectionTitle}</h2></div><p>{t.collectionBody}</p></div>
        <div className="collection-controls"><span>{t.badge}</span><div className="filters" role="group" aria-label="Filter product categories">
          {(["ALL","GREEN","ROAST","DRIP"] as Category[]).map((key)=><button key={key} className={filter===key?"selected":""} onClick={()=>setFilter(key)}>{key==="ALL"?t.all:key==="GREEN"?t.green:key==="ROAST"?t.roast:t.drip}</button>)}
        </div></div>
        <div className="product-grid">
          {products.filter(p=>filter==="ALL"||p.id===filter).map(p=><article className="product" key={p.id}><div className="product-image" style={{backgroundImage:`url("${p.image}")`}}/><div className="product-meta"><span>{p.number} / {p.id}</span><span>{t.planned}</span></div><h3>{p.id==="GREEN"?t.green:p.id==="ROAST"?t.roast:t.drip}</h3><p>{p.subtitle}</p></article>)}
        </div>
        <p className="collection-foot">{t.unavailable}</p>
      </section>

      <section className="philosophy" id="philosophy">
        <div className="philosophy-bg"/>
        <div className="philosophy-copy" data-reveal><p className="kicker">{t.transparency}</p><h2>{t.transparencyTitle}</h2><p>{t.transparencyBody}</p></div>
        <div className="philosophy-mark">REd<span>.</span></div>
      </section>

      <section className="closing">
        <p className="kicker">{t.ctaKicker}</p><h2>{t.ctaTitle}</h2><p>{t.ctaBody}</p><button className="underlink underlink-light" onClick={()=>setModal(true)}>{t.cta}<span>↗</span></button>
      </section>

      <footer className="footer"><a className="logo" href="#top">REd<span>.</span></a><p>{t.footer}</p><button onClick={()=>window.scrollTo({top:0,behavior:"smooth"})}>{t.back} ↑</button><small>© REd.COFFEE · THAILAND</small></footer>

      {intro && <div className={introClosing ? "intro intro-closing" : "intro"} onTransitionEnd={closeIntroAfterFade} role="dialog" aria-modal="true" aria-label="REd.Coffee cinematic introduction">
        <div className="intro-landscape"/><div className="intro-vignette"/>
        <div className="intro-copy"><span>AN ORIGIN STORY</span><strong>REd<span>.</span></strong><small>COFFEE / THAILAND</small></div>
        <div className="intro-actions"><button onClick={dismissIntro}>{t.enter}<span>↗</span></button><button className="skip" onClick={dismissIntro}>{t.skip}</button></div>
        <div className="intro-bottom">FROM THE LAND. BY HAND. WITH INTENTION.</div>
      </div>}

      {modal && <div className="modal-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)setModal(false);}}><section className="lot-modal" role="dialog" aria-modal="true" aria-labelledby="lot-modal-title"><button className="modal-x" onClick={()=>setModal(false)} aria-label="Close">×</button><p className="kicker">REd.COFFEE / LOT PROTOCOL</p><h2 id="lot-modal-title">{t.modalTitle}</h2><p>{t.modalBody}</p><button className="modal-done" onClick={()=>setModal(false)}>{t.modalClose} ↗</button></section></div>}
    </main>
  );
}

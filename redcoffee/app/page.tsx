"use client";

import { useEffect, useState } from "react";
import type { FormEvent } from "react";

type Language = "TH" | "EN";
type Category = "All" | "Green" | "Roasted" | "Drip";

const copy = {
  TH: {
    nav: ["ต้นกำเนิด", "การทดลอง", "คอลเลกชัน", "แนวคิด"],
    eyebrow: "SPECIALTY COFFEE · THAILAND",
    heroLine1: "DARKNESS",
    heroLine2: "HAS AN",
    heroLine3: "ORIGIN.",
    heroText: "ทุกเมล็ดมีจุดเริ่มต้น ทุกกระบวนการทิ้งร่องรอย และทุกความมืดมีเรื่องราวของมัน",
    explore: "สำรวจโลกของเรา",
    story: "เรื่องราวของ REd.",
    introKicker: "NOT JUST A CUP. A POINT OF VIEW.",
    introTitle: "เราไม่ได้ตามหาความสมบูรณ์แบบ\nเราออกเดินทางเพื่อค้นพบมัน",
    introBody: "REd.Coffee คือพื้นที่ของกาแฟที่มีตัวตน ตั้งแต่ผลเชอร์รีบนต้น การคัดเลือก การแปรรูป ไปจนถึงเมล็ดกาแฟในมือคุณ เราเชื่อในความใส่ใจ ความโปร่งใส และความกล้าที่จะทดลอง",
    originLabel: "01 / ORIGIN",
    originTitle: "ทุกอย่างเริ่มต้น\nจากแหล่งกำเนิด",
    originBody: "เราให้ความสำคัญกับสายพันธุ์ แหล่งปลูก ฤดูกาล และผู้คนเบื้องหลังเมล็ดกาแฟ รายละเอียดของแต่ละล็อตจะถูกบันทึกตามข้อมูลที่ตรวจสอบได้",
    processLabel: "02 / PROCESS",
    processTitle: "จากเชอร์รี\nสู่ตัวตนของเมล็ด",
    processBody: "คัดผล · หมัก · ตาก · สีสาร · คั่ว ทุกขั้นตอนเปลี่ยนบุคลิกของกาแฟ เราบันทึกสิ่งที่ทำจริง เรียนรู้จากผลลัพธ์ และไม่แต่งเรื่องให้เมล็ดกาแฟ",
    collectionLabel: "03 / THE COLLECTION",
    collectionTitle: "ล็อตเล็ก\nรายละเอียดไม่เล็ก",
    collectionBody: "คอลเลกชันจะเติบโตไปพร้อมกับวัตถุดิบและความพร้อมของเรา ข้อมูลสินค้าและสถานะจำหน่ายจะแสดงเมื่อผ่านการยืนยันแล้ว",
    all: "ทั้งหมด",
    green: "สารกาแฟ",
    roasted: "เมล็ดคั่ว",
    drip: "ดริป",
    planned: "หมวดสินค้าที่วางแผนไว้",
    lotLabel: "04 / LIMITED LOT",
    lotTitle: "ไม่ใช่กาแฟที่มีตลอดไป",
    lotBody: "เราเริ่มจากล็อตเล็กที่ดูแลได้จริง เมื่อมีล็อตพร้อมจำหน่าย เราจะเปิดเผยข้อมูล ปริมาณ และช่วงเวลาสั่งซื้ออย่างชัดเจน",
    notify: "รับข่าวสารล็อตใหม่",
    manifesto: "OUR PHILOSOPHY",
    manifestoTitle: "RAW IN SPIRIT.\nREFINED BY CRAFT.",
    manifestoBody: "ความดิบไม่ใช่การละเลยรายละเอียด แต่คือความซื่อตรงต่อวัตถุดิบและกระบวนการ ความลึกลับไม่ใช่การปิดบัง แต่คือพื้นที่ให้ค้นพบ",
    footerLine: "กาแฟมีต้นกำเนิด เรื่องราวก็เช่นกัน",
    footerNote: "A work in progress. Built with intention.",
    close: "ปิด",
    email: "อีเมลของคุณ",
    send: "ลงทะเบียนความสนใจ",
    formNote: "แบบฟอร์มนี้เป็นตัวอย่างหน้าตาเว็บไซต์ ยังไม่ได้เชื่อมต่อระบบจัดเก็บข้อมูลหรือส่งอีเมล",
    formSuccess: "ได้รับข้อมูลตัวอย่างในหน้านี้แล้ว — ยังไม่มีการส่งข้อมูลไปยังเซิร์ฟเวอร์",
    skip: "ข้าม",
    enter: "เข้าสู่ REd.",
  },
  EN: {
    nav: ["Origin", "Experiments", "Collection", "Philosophy"],
    eyebrow: "SPECIALTY COFFEE · THAILAND",
    heroLine1: "DARKNESS",
    heroLine2: "HAS AN",
    heroLine3: "ORIGIN.",
    heroText: "Every bean begins somewhere. Every process leaves a trace. Every darkness has a story.",
    explore: "Explore our world",
    story: "The REd. story",
    introKicker: "NOT JUST A CUP. A POINT OF VIEW.",
    introTitle: "We are not chasing perfection.\nWe are setting out to discover it.",
    introBody: "REd.Coffee is a place for coffee with character — from cherry selection and processing to the bean in your hands. We believe in care, transparency, and the courage to experiment.",
    originLabel: "01 / ORIGIN",
    originTitle: "Everything begins\nat the source.",
    originBody: "We care about cultivar, growing place, season, and the people behind each coffee. Every lot will carry details grounded in information we can verify.",
    processLabel: "02 / PROCESS",
    processTitle: "From cherry\nto character.",
    processBody: "Select · Ferment · Dry · Mill · Roast. Each step shapes a coffee’s personality. We document what we do, learn from the outcome, and never invent a story for a bean.",
    collectionLabel: "03 / THE COLLECTION",
    collectionTitle: "Small lots.\nNo small details.",
    collectionBody: "The collection will grow with our harvest and capacity. Product details and availability will appear only when they are verified.",
    all: "All",
    green: "Green",
    roasted: "Roasted",
    drip: "Drip",
    planned: "Planned product categories",
    lotLabel: "04 / LIMITED LOT",
    lotTitle: "Not here forever.",
    lotBody: "We begin with small lots we can genuinely care for. When a lot is ready, its details, quantity, and order window will be shared clearly.",
    notify: "Hear about new lots",
    manifesto: "OUR PHILOSOPHY",
    manifestoTitle: "RAW IN SPIRIT.\nREFINED BY CRAFT.",
    manifestoBody: "Raw does not mean careless. It means honest about the material and the process. Mystery is not concealment; it is room for discovery.",
    footerLine: "Coffee has an origin. So does every story.",
    footerNote: "A work in progress. Built with intention.",
    close: "Close",
    email: "Your email",
    send: "Register interest",
    formNote: "This is a front-end demonstration. It is not connected to a database or email service.",
    formSuccess: "Demo interaction complete — no information has been sent to a server.",
    skip: "Skip",
    enter: "Enter REd.",
  },
};

const categories: Category[] = ["All", "Green", "Roasted", "Drip"];

export default function Home() {
  const [language, setLanguage] = useState<Language>("TH");
  const [introOpen, setIntroOpen] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [category, setCategory] = useState<Category>("All");
  const [submitted, setSubmitted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const t = copy[language];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!introOpen) return;
    const timer = window.setTimeout(() => setIntroOpen(false), 4200);
    return () => window.clearTimeout(timer);
  }, [introOpen]);

  useEffect(() => {
    document.body.style.overflow = introOpen || modalOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [introOpen, modalOpen]);

  function scrollTo(id: string) {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <main>
      <div className={`site-shell ${scrolled ? "is-scrolled" : ""}`}>
        <header className="site-header">
          <a className="wordmark" href="#top" aria-label="REd.Coffee home">REd<span>.</span><small>COFFEE</small></a>
          <nav className={menuOpen ? "main-nav nav-open" : "main-nav"} aria-label="Main navigation">
            <button onClick={() => scrollTo("origin")}>{t.nav[0]}</button>
            <button onClick={() => scrollTo("process")}>{t.nav[1]}</button>
            <button onClick={() => scrollTo("collection")}>{t.nav[2]}</button>
            <button onClick={() => scrollTo("philosophy")}>{t.nav[3]}</button>
          </nav>
          <div className="header-actions">
            <button className="language-toggle" onClick={() => setLanguage(language === "TH" ? "EN" : "TH")} aria-label="Switch language">{language === "TH" ? "EN" : "TH"}</button>
            <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu"><span /><span /></button>
          </div>
        </header>
      </div>

      <section className="hero" id="top">
        <div className="hero-image" />
        <div className="hero-grain" />
        <div className="hero-content">
          <p className="eyebrow">{t.eyebrow}</p>
          <h1><span>{t.heroLine1}</span><span>{t.heroLine2}</span><span className="outline-word">{t.heroLine3}</span></h1>
          <p className="hero-copy">{t.heroText}</p>
          <button className="text-link light-link" onClick={() => scrollTo("origin")}><span>{t.explore}</span><i>↘</i></button>
        </div>
        <div className="hero-side-note">EST. IN THE MAKING <span>—</span> THAILAND</div>
        <div className="hero-bottom"><span>SCROLL TO DISCOVER</span><span className="scroll-line" /><span>01 — 04</span></div>
      </section>

      <section className="manifesto section-pad" id="story">
        <div className="section-index">{t.introKicker}</div>
        <div className="manifesto-main">
          <h2>{t.introTitle}</h2>
          <div className="manifesto-aside"><span className="red-mark">R.</span><p>{t.introBody}</p><button className="text-link" onClick={() => scrollTo("philosophy")}><span>{t.story}</span><i>↗</i></button></div>
        </div>
        <div className="manifesto-foot"><span>REd.COFFEE / FIELD NOTES</span><span>CHIANG MAI · THAILAND</span></div>
      </section>

      <section className="origin-section" id="origin">
        <div className="origin-photo"><div className="photo-caption">THE BEGINNING IS NEVER JUST ONE THING.</div></div>
        <div className="origin-copy section-pad">
          <p className="section-index">{t.originLabel}</p>
          <h2>{t.originTitle}</h2>
          <p className="body-copy">{t.originBody}</p>
          <div className="vertical-stamp">SOURCE / SEASON / PEOPLE</div>
        </div>
      </section>

      <section className="process-section section-pad" id="process">
        <div className="process-heading">
          <p className="section-index">{t.processLabel}</p>
          <h2>{t.processTitle}</h2>
          <p className="body-copy">{t.processBody}</p>
        </div>
        <div className="process-visual">
          <div className="process-image" />
          <div className="process-steps">
            {["CHERRY", "FERMENT", "DRY", "GREEN", "ROAST"].map((step, index) => <div className="process-step" key={step}><span>0{index + 1}</span><b>{step}</b><i>↗</i></div>)}
          </div>
          <span className="process-note">A LOT IS A JOURNEY, NOT JUST A NUMBER.</span>
        </div>
      </section>

      <section className="collection-section section-pad" id="collection">
        <div className="collection-top">
          <div><p className="section-index">{t.collectionLabel}</p><h2>{t.collectionTitle}</h2></div>
          <p className="body-copy">{t.collectionBody}</p>
        </div>
        <div className="collection-toolbar">
          <span>{t.planned}</span>
          <div className="filters" role="group" aria-label="Product category">
            {categories.map((item) => <button key={item} className={category === item ? "active" : ""} onClick={() => setCategory(item)}>{item === "All" ? t.all : item === "Green" ? t.green : item === "Roasted" ? t.roasted : t.drip}</button>)}
          </div>
        </div>
        <div className="collection-grid">
          {(category === "All" || category === "Green") && <article className="collection-card green-card"><div className="card-image" /><div className="card-meta"><span>01 / GREEN COFFEE</span><span>PLANNED</span></div><h3>{t.green}</h3><p>Fresh beginnings. Traceable lots.</p></article>}
          {(category === "All" || category === "Roasted") && <article className="collection-card roast-card"><div className="card-image" /><div className="card-meta"><span>02 / ROASTED</span><span>PLANNED</span></div><h3>{t.roasted}</h3><p>Light · Medium · Dark</p></article>}
          {(category === "All" || category === "Drip") && <article className="collection-card drip-card"><div className="card-image" /><div className="card-meta"><span>03 / DRIP</span><span>PLANNED</span></div><h3>{t.drip}</h3><p>A little ritual, wherever you are.</p></article>}
        </div>
        <p className="availability-note">NO PRODUCTS AVAILABLE FOR PURCHASE YET · COLLECTION PREVIEW</p>
      </section>

      <section className="limited-section">
        <div className="limited-image" />
        <div className="limited-content section-pad">
          <p className="section-index">{t.lotLabel}</p>
          <h2>{t.lotTitle}</h2>
          <p className="body-copy">{t.lotBody}</p>
          <button className="text-link light-link" onClick={() => { setSubmitted(false); setModalOpen(true); }}><span>{t.notify}</span><i>↗</i></button>
          <span className="limited-number">LOT<br />NO. 001</span>
        </div>
      </section>

      <section className="philosophy-section section-pad" id="philosophy">
        <p className="section-index">{t.manifesto}</p>
        <h2>{t.manifestoTitle}</h2>
        <p className="body-copy">{t.manifestoBody}</p>
        <div className="philosophy-seal">R<span>.</span></div>
      </section>

      <footer className="site-footer">
        <div className="footer-top"><a className="footer-wordmark" href="#top">REd<span>.</span></a><p>{t.footerLine}</p><button onClick={() => scrollTo("top")}>BACK TO TOP ↑</button></div>
        <div className="footer-bottom"><span>© REd.COFFEE</span><span>{t.footerNote}</span><span>THAILAND</span></div>
      </footer>

      {introOpen && <div className="intro-screen" aria-label="REd.Coffee introduction"><div className="intro-orb" /><div className="intro-center"><span>THE WORLD OF</span><strong>REd<span>.</span></strong><small>COFFEE / THAILAND</small></div><button onClick={() => setIntroOpen(false)}>{t.enter} ↗</button><button className="intro-skip" onClick={() => setIntroOpen(false)}>{t.skip}</button><div className="intro-progress" /></div>}

      {modalOpen && <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setModalOpen(false); }}><section className="interest-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><button className="modal-close" onClick={() => setModalOpen(false)} aria-label={t.close}>×</button><p className="section-index">REd.COFFEE / FIELD NOTES</p><h2 id="modal-title">{t.notify}</h2>{submitted ? <p className="form-success">{t.formSuccess}</p> : <form onSubmit={handleSubmit}><label htmlFor="interest-email">{t.email}</label><input id="interest-email" type="email" placeholder="name@example.com" required /><button className="submit-button" type="submit">{t.send} ↗</button></form>}<p className="form-note">{t.formNote}</p></section></div>}
    </main>
  );
}

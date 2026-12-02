import React, { useEffect, useRef, useState } from "react";
import "./App.css";

import waxSeal from "./assets/waxseal.png";
import floralLeft from "./assets/floral-left.png";
import floralRight from "./assets/floral-right.png";

const venueAddress =
  "G.No. 25/2, Iqra Educational Complex, Shirsoli Road (Mohadi Shivar / Iqra Nagar), near G.H. Raisoni College of Engineering, Jalgaon, Maharashtra 425002";

const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  "Iqra Education Society Campus, " + venueAddress
)}`;

const calendarUrl =
  "https://calendar.google.com/calendar/render?action=TEMPLATE&text=Nikah%20-%20Tabreez%20%26%20Zainab&dates=20261230T053000Z/20261230T073000Z&details=Join%20us%20to%20celebrate%20the%20Nikah%20of%20Tabreez%20%26%20Zainab.&location=Iqra%20Education%20Society%20Campus%2C%20Jalgaon%2C%20Maharashtra";

const translations = {
  English: {
    scroll: "SCROLL TO CONTINUE", invitation: "THE WEDDING INVITATION",
    welcomeTranslation: "In the name of Allah, the Most Gracious, the Most Merciful.",
    assalam: "ASSALAMU ALAIKUM", greeting: "WA RAHMATULLAH WA BARAKATAH",
    welcomeMessage: "With the blessings of Allah, we invite you to celebrate the beginning of a beautiful journey filled with love, happiness, togetherness and countless blessings.",
    coupleEyebrow: "TWO HEARTS · ONE JOURNEY", couple: "The Couple", bride: "THE BRIDE", groom: "THE GROOM", daughter: "Daughter of", son: "Son of",
    nikahEyebrow: "A DAY TO REMEMBER", nikah: "The Nikah", nikahDescription: "A special day, a blessed beginning. Scratch the card to reveal our Nikah date.", scratch: "SCRATCH TO REVEAL", date: "30 DECEMBER 2026", day: "WEDNESDAY · 11:00 AM", calendar: "ADD TO GOOGLE CALENDAR",
    venueEyebrow: "WHERE WE CELEBRATE", venue: "The Venue", maps: "OPEN IN GOOGLE MAPS",
    closingEyebrow: "A NEW BEGINNING", blessings: "With Allah's Blessings", closingMessage: "With Allah's blessings, we begin a beautiful new chapter together. We would be honoured to have your presence and duas as we celebrate the union of two hearts joined by His divine decree.", dateClosing: "30 December 2026", duas: "With Love & Duas"
  },
  Urdu: {
    scroll: "اگلے حصے کے لیے آگے بڑھیں", invitation: "شادی کا دعوت نامہ",
    welcomeTranslation: "اللہ کے نام سے جو نہایت مہربان، بے حد رحم فرمانے والا ہے۔",
    assalam: "السلام علیکم", greeting: "ورحمۃ اللہ وبرکاتہ",
    welcomeMessage: "اللہ کے فضل و کرم سے، ہم آپ کو محبت، خوشی، ساتھ اور بے شمار برکتوں سے بھرے ایک خوبصورت سفر کے آغاز کی تقریب میں شرکت کی دعوت دیتے ہیں۔",
    coupleEyebrow: "دو دل · ایک سفر", couple: "جوڑا", bride: "دلہن", groom: "دولہا", daughter: "دختر", son: "فرزند",
    nikahEyebrow: "یادگار دن", nikah: "نکاح", nikahDescription: "ایک خاص دن، ایک بابرکت آغاز۔ نکاح کی تاریخ دیکھنے کے لیے کارڈ کو کھرچیں۔", scratch: "تاریخ دیکھنے کے لیے کھرچیں", date: "۳۰ دسمبر ۲۰۲۶", day: "بدھ · صبح ۱۱ بجے", calendar: "گوگل کیلنڈر میں شامل کریں",
    venueEyebrow: "تقریب کا مقام", venue: "تقریب کا مقام", maps: "گوگل میپس میں کھولیں",
    closingEyebrow: "ایک نئی شروعات", blessings: "اللہ کے فضل سے", closingMessage: "اللہ کے فضل سے، ہم ایک خوبصورت نئے باب کا آغاز کر رہے ہیں۔ ہمیں خوشی ہوگی اگر آپ اپنی موجودگی اور دعاؤں سے اس تقریب کو رونق بخشیں، جہاں دو دل اللہ کے حکم سے ایک ہو رہے ہیں۔", dateClosing: "۳۰ دسمبر ۲۰۲۶", duas: "محبت اور دعاؤں کے ساتھ"
  },
  Marathi: {
    scroll: "पुढे जाण्यासाठी स्क्रोल करा", invitation: "विवाहाचे आमंत्रण",
    welcomeTranslation: "अत्यंत कृपाळू आणि दयाळू अल्लाहच्या नावाने.",
    assalam: "अस्सलामु अलैकुम", greeting: "व रहमतुल्लाहि व बरकातुहू",
    welcomeMessage: "अल्लाहच्या आशीर्वादाने, प्रेम, आनंद, एकत्रितपणा आणि असंख्य आशीर्वादांनी भरलेल्या सुंदर प्रवासाच्या सुरुवातीचा आनंद साजरा करण्यासाठी आम्ही आपल्याला आमंत्रित करतो.",
    coupleEyebrow: "दोन हृदये · एक प्रवास", couple: "वधू आणि वर", bride: "वधू", groom: "वर", daughter: "सुकन्या", son: "सुपुत्र",
    nikahEyebrow: "अविस्मरणीय दिवस", nikah: "निकाह", nikahDescription: "एक खास दिवस, एक मंगलमय सुरुवात. निकाहची तारीख पाहण्यासाठी कार्ड खरवडा.", scratch: "तारीख पाहण्यासाठी खरवडा", date: "३० डिसेंबर २०२६", day: "बुधवार · सकाळी ११ वाजता", calendar: "गूगल कॅलेंडरमध्ये जोडा",
    venueEyebrow: "समारंभाचे ठिकाण", venue: "समारंभाचे ठिकाण", maps: "गूगल मॅप्समध्ये उघडा",
    closingEyebrow: "एक नवी सुरुवात", blessings: "अल्लाहच्या आशीर्वादाने", closingMessage: "अल्लाहच्या आशीर्वादाने, आम्ही एक सुंदर नवीन अध्याय सुरू करत आहोत. अल्लाहच्या इच्छेने एकत्र येणाऱ्या दोन हृदयांच्या या सोहळ्यात आपली उपस्थिती आणि दुआ लाभल्यास आम्हाला आनंद होईल.", dateClosing: "३० डिसेंबर २०२६", duas: "प्रेम आणि दुआंसह"
  }
};

function ScrollButton({ target, label }) {
  const scrollToSection = () => {
    document.getElementById(target)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <button
      className="scroll-button"
      type="button"
      onClick={scrollToSection}
    >
      <span>{label}</span>
      <i>↓</i>
    </button>
  );
}

/* =================================
   NIKAH SCRATCH CARD
================================= */

function ScratchCard({ t }) {
  const canvasRef = useRef(null);
  const strokes = useRef(0);
  const drawing = useRef(false);

  const [revealed, setRevealed] = useState(false);
  const [celebrate, setCelebrate] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.max(1, window.devicePixelRatio || 1);

    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;

    ctx.scale(dpr, dpr);

    const gradient = ctx.createLinearGradient(
      0,
      0,
      rect.width,
      rect.height
    );

    gradient.addColorStop(0, "#BCA979");
    gradient.addColorStop(0.5, "#F1E4C3");
    gradient.addColorStop(1, "#C9B582");

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, rect.width, rect.height);

    ctx.fillStyle = "rgba(76, 67, 48, 0.8)";
    ctx.font = "600 12px Montserrat, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(
      t.scratch,
      rect.width / 2,
      rect.height / 2
    );

    ctx.globalCompositeOperation = "destination-out";
  }, []);

  const scratch = (event) => {
    if (revealed) return;

    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const ctx = canvas.getContext("2d");

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 20, 0, Math.PI * 2);
    ctx.fill();

    strokes.current += 1;

    if (strokes.current >= 30) {
      setRevealed(true);
      setCelebrate(true);

      window.setTimeout(() => {
        setCelebrate(false);
      }, 2600);
    }
  };

  return (
    <div className={`scratch-wrap ${revealed ? "is-revealed" : ""}`}>
      <div className="scratch-under">
        <span className="revealed-label">{t.nikah.toUpperCase()}</span>

        <strong>{t.date}</strong>

        <span className="revealed-day">
          {t.day}
        </span>
      </div>

      {!revealed && (
        <canvas
          ref={canvasRef}
          className="scratch-canvas"
          onPointerDown={(event) => {
            drawing.current = true;
            event.currentTarget.setPointerCapture(event.pointerId);
            scratch(event);
          }}
          onPointerMove={(event) => {
            if (drawing.current) scratch(event);
          }}
          onPointerUp={() => {
            drawing.current = false;
          }}
          onPointerCancel={() => {
            drawing.current = false;
          }}
          aria-label="Scratch to reveal the Nikah date"
        />
      )}

      {celebrate && (
        <div className="confetti" aria-hidden="true">
          {Array.from({ length: 28 }, (_, index) => (
            <b key={index} style={{ "--i": index }} />
          ))}
        </div>
      )}
    </div>
  );
}

function App() {
  const [isOpening, setIsOpening] = useState(false);
  const [isOpened, setIsOpened] = useState(false);
  const [language, setLanguage] = useState("English");
  const t = translations[language];
  const isUrdu = language === "Urdu";

  // Open invitation
  const openInvitation = () => {
    if (isOpening || isOpened) return;
    setIsOpening(true);
  };

  // Complete the existing envelope animation
  const finishOpening = () => {
    setIsOpened(true);
  };

  return (
    <main
      className={`invitation-container ${
        isOpened ? "invitation-opened" : ""
      }`}
    >
      {isOpened && (
        <div className="language-switcher" role="group" aria-label="Choose language">
          {["English", "Urdu", "Marathi"].map((item) => (
            <button
              key={item}
              type="button"
              className={language === item ? "active" : ""}
              onClick={() => setLanguage(item)}
              aria-pressed={language === item}
            >
              {item === "Urdu" ? "اردو" : item === "Marathi" ? "मराठी" : "English"}
            </button>
          ))}
        </div>
      )}

      {/* =================================
          SECTION 1 - WELCOME PAGE
      ================================= */}

      <section
        id="welcome"
        className={`welcome-page ${
          isOpened ? "show-welcome" : ""
        }`}
      >
        <div className="welcome-content">

          <p className="bismillah" lang="ar" dir="rtl">
            بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
          </p>

          <p className="welcome-translation" dir={isUrdu ? "rtl" : "ltr"}>
            {t.welcomeTranslation}
          </p>

          <div className="gold-line" />

          <p className="invitation-label" dir={isUrdu ? "rtl" : "ltr"}>
            {t.assalam}
          </p>

          <h1 dir={isUrdu ? "rtl" : "ltr"}>{t.greeting}</h1>

          <p className="welcome-message" dir={isUrdu ? "rtl" : "ltr"}>
            {t.welcomeMessage}
          </p>

        </div>

        <ScrollButton target="couple" label={t.scroll} />
      </section>

      {/* =================================
          EXISTING ENVELOPE
          KEEPING ORIGINAL STRUCTURE
      ================================= */}

      {!isOpened && (
        <div
          className={`envelope ${
            isOpening ? "envelope-opening" : ""
          }`}
        >

          {/* LEFT FLORAL PNG */}

          <img
            src={floralLeft}
            alt=""
            className="floral-image floral-left"
          />

          {/* RIGHT FLORAL PNG */}

          <img
            src={floralRight}
            alt=""
            className="floral-image floral-right"
          />
                    {/* FOUR ORIGINAL ENVELOPE FLAPS */}

          <div className="flap flap-top" />

          <div className="flap flap-left" />

          <div className="flap flap-right" />

          <div
            className="flap flap-bottom"
            onAnimationEnd={finishOpening}
          />

          {/* BOTTOM INVITATION TEXT */}

          <div className="envelope-instruction">
            <p className="invitation-title">
              WEDDING INVITATION
            </p>

            <p className="open-instruction">
              Click to Open
            </p>
          </div>

        </div>
      )}

      {/* CENTER WAX SEAL */}

      {!isOpening && !isOpened && (
        <button
          className="seal-button"
          onClick={openInvitation}
          aria-label="Open wedding invitation"
          type="button"
        >
          <img
            src={waxSeal}
            alt="T and Z Wax Seal"
            className="wax-seal"
          />
        </button>
      )}

      {/* =================================
          SECTION 2 - THE COUPLE
      ================================= */}

      {isOpened && (
        <div className={`additional-sections ${isUrdu ? "language-urdu" : ""}`} dir={isUrdu ? "rtl" : "ltr"}>

          <section
            id="couple"
            className="content-section couple-section"
          >
            <div className="section-inner">

              <p className="section-eyebrow">
                {t.coupleEyebrow}
              </p>

              <h2 className="section-heading">
                {t.couple}
              </h2>

              <div className="couple-grid">

                <div className="person-block" dir={isUrdu ? "rtl" : "ltr"}>
                  <span className="person-label">
                    {t.bride.toUpperCase()}
                  </span>

                  <h3>Dr. Zainab Naaz</h3>

                  <p className="person-degree">BDS</p>

                  <div className="small-gold-line" />

                  <p>{t.daughter}</p>

                  <p>
                    Mr. Sajid Shaikh
                    <br />
                    &amp; Anjum Naaz
                  </p>
                </div>

                <div className="couple-ampersand">
                  &amp;
                </div>

                <div className="person-block" dir={isUrdu ? "rtl" : "ltr"}>
                  <span className="person-label">
                    {t.groom.toUpperCase()}
                  </span>

                  <h3>Dr. Tabreez Khan</h3>

                  <p className="person-degree">MBBS</p>

                  <div className="small-gold-line" />

                  <p>{t.son}</p>

                  <p>
                    Mr. Kadir Khan
                    <br />
                    &amp; Nasim Khan
                  </p>
                </div>

              </div>

            </div>

            <ScrollButton target="nikah" label={t.scroll} />
          </section>

          {/* =================================
              SECTION 3 - THE NIKAH
          ================================= */}

          <section
            id="nikah"
            className="content-section nikah-section"
          >
            <div className="section-inner">

              <p className="section-eyebrow">
                {t.nikahEyebrow}
              </p>

              <h2 className="section-heading">
                {t.nikah}
              </h2>

              <p className="section-description">
                {t.nikahDescription}
              </p>

              <ScratchCard t={t} />

              <a
                className="gold-outline-button"
                href={calendarUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t.calendar.toUpperCase()} <span>↗</span>
              </a>

            </div>

            <ScrollButton target="venue" label={t.scroll} />
          </section>

          {/* =================================
              SECTION 4 - THE VENUE
          ================================= */}

          <section
            id="venue"
            className="content-section venue-section"
          >
            <div className="section-inner">

              <p className="section-eyebrow">
                {t.venueEyebrow}
              </p>

              <h2 className="section-heading">
                {t.venue}
              </h2>

              <span className="venue-symbol">⌖</span>

              <h3 className="venue-name">
                Iqra Education Society Campus
              </h3>

              <p className="venue-address" dir={isUrdu ? "rtl" : "ltr"}>
                {venueAddress}
              </p>

              <a
                className="gold-outline-button"
                href={mapUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t.maps.toUpperCase()} <span>↗</span>
              </a>

            </div>

            <ScrollButton target="closing" label={t.scroll} />
          </section>

          {/* =================================
              SECTION 5 - FINAL CLOSING PAGE
          ================================= */}

          <section
            id="closing"
            className="content-section closing-section"
          >
            <div className="closing-inner">

              <p className="section-eyebrow">
                {t.closingEyebrow}
              </p>

              <span className="closing-star">✦</span>

              <h2>{t.blessings}</h2>

              <p className="closing-message" dir={isUrdu ? "rtl" : "ltr"}>
                {t.closingMessage}
              </p>

              <div className="closing-divider">
                <span>❧</span>
                <i />
                <span>❧</span>
              </div>

              <h3>
                Tabreez <span>&amp;</span> Zainab
              </h3>

              <p className="closing-date">
                {t.dateClosing}
              </p>

              <p className="closing-duas">
                {t.duas}
              </p>

            </div>
          </section>

        </div>
      )}

    </main>
  );
}

export default App;
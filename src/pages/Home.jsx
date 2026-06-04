import { Link } from "react-router-dom";
import "../styles/home.css";

function Home() {
  return (
    <div className="home-page">
      <section className="home-hero">
        <div className="home-hero-inner">
          <div className="hero-copy">
            <span>د لبنیاتو نوښت</span>
            <h1>صمدي د لبنیاتو پاک او تازه محصولات</h1>
            <p>
              زموږ لبنیات د هرې کورنۍ باور دي. تازه شیدې، خوندور پنیر، نرم مستې او صحي کوچ د مستقیمې تولیدي ساحې څخه ستاسو تر مېز پورې.
            </p>
            <div className="hero-actions">
              <Link to="/products" className="hero-button">محصولات وګورئ</Link>
              <Link to="/contact" className="hero-button hero-button-secondary">اوس اړیکه</Link>
            </div>
          </div>
          <div className="hero-stats">
            <div className="stat-card">
              <strong>۱۲+</strong>
              <span>ټول پلورنځي</span>
            </div>
            <div className="stat-card">
              <strong>۴۷٬۰۰۰+</strong>
              <span>ورځنۍ شیدې</span>
            </div>
            <div className="stat-card">
              <strong>۸۹%</strong>
              <span>رضایت لرونکي مراجعین</span>
            </div>
          </div>
        </div>
      </section>
      <section className="features-section">
        <div className="section-head">
          <h2>زموږ غوره محصولات</h2>
          <p>صمدي لبنیاتو هر محصول د طبیعي ذائقه، پاکوالي او لوړې کیفیت لپاره جوړ کړی دی.</p>
        </div>
        <div className="feature-grid">
          <div className="feature-card">
            <span></span>
            <strong>تازه شیدې</strong>
            <p>خالص شیدې چې له تازه تولید څخه پرته هوا ته نه پرېږدو او مستقیم تاسو ته له فارم څخه راځي.</p>
          </div>
          <div className="feature-card">
            <span></span>
            <strong>ساده پنیر</strong>
            <p>خوندور پنیر له طبیعي شیدو څخه جوړ شوی، د هرې خوراکي ډوډۍ لپاره مناسب.</p>
          </div>
          <div className="feature-card">
            <span></span>
            <strong>کوچ</strong>
            <p>کوچ چې د خالصې ساتنې او نرمې جوړښت سره ستاسو د خوړو ځانګړی خوند لوړوي.</p>
          </div>
        </div>
      </section>
      <section className="about-section">
        <div className="section-head">
          <h2>صمدي د لبنیاتو کیسه</h2>
          <p>په هر ګام کې مو کیفیت، خونديتوب او د افغانستان د کورنۍ ژوند ته ښه والی په پام کې نیولی دی.</p>
        </div>
        <div className="feature-grid">
          <div className="value-card">
            <strong>زموږ هدف </strong>
            <p>موږ د طبیعي محصولاتو او سالمې تولید لارې ته ژمن یو، ترڅو هره کورنۍ د باور وړ لبنیات ترلاسه کړي.</p>
          </div>
          <div className="value-card">
            <strong>نړیوال معیار</strong>
            <p>د محصولاتو ازموینې، پاکوالی او بسته بندي ټول د نړیوالو معیارونو سره سمون لري.</p>
          </div>
          <div className="value-card">
            <strong>فوري تحویلي</strong>
            <p>تازه محصولات په ښه شرایطو کې ستاسو  کورونو، پلورنځیو او رستورانونو ته ورسوو.</p>
          </div>
        </div>
      </section>
      <section className="quality-section">
        <div className="quote-banner">
          <strong>پاکوالی، طراوت او خوند یوازې صمدي لبنیاتو کې.</strong>
          <p>موږ هر شېبه هڅه کوو چې لبنیات داسې چمتو کړو چې ستاسو د کورنۍ ورځ د ښې انرژۍ او روغتیا سره پيل شي.</p>
        </div>
      </section>
    </div>
  );
}

export default Home;

import "../styles/contact.css";

function Contact() {
  return (
    <div className="contact-page">
      <section className="contact-hero">
        <div>
          <h1>زموږ سره اړیکه ونیسئ</h1>
          <p>ستاسو پوښتنې، فرمایشونه او ملاتړ زموږ لپاره مهم دي. زموږ ټیم همیشه ستاسو لپاره چمتو دی.</p>
        </div>
      </section>
      <section className="contact-main">
        <div className="contact-grid">
          <div className="contact-card">
            <h3>اړیکې معلومات</h3>
            <div className="contact-list">
              <div className="contact-pill">
                <strong>موبايل</strong>
                <span>0706728124</span>
              </div>
              <div className="contact-pill">
                <strong>برېښنالیک</strong>
                <span>mirwaissamadi64@gmail.com</span>
              </div>
              <div className="contact-pill">
                <strong>پته</strong>
                <span>هرات ، افغانستان</span>
              </div>
            </div>
            <div className="map-placeholder">
              <h3>د ګوګل نقشې ځای</h3>
              <p>دلته ستاسو د دفتر موقعیت یا د توزیع مرکز نقشه ښودل کیدی شي.</p>
            </div>
            <div className="social-row">
              <a className="social-link" href="https://www.facebook.com" target="_blank" rel="noreferrer">فېسبوک</a>
              <a className="social-link" href="https://www.instagram.com" target="_blank" rel="noreferrer">انسټاګرام</a>
              <a className="social-link" href="https://www.whatsapp.com" target="_blank" rel="noreferrer">واټساپ</a>
            </div>
          </div>
          <div className="form-panel">
            <h3>موږ ته پیام واستوئ</h3>
            <form className="contact-form">
              <label>
                ایمیل
                <input
                  type="email"
                  name="email"
                  autoComplete="email"
                  className="contact-input"
                  placeholder="ستاسو ایمیل"
                />
              </label>
              <label>
                موبایل
                <input
                  type="tel"
                  name="phone"
                  autoComplete="tel"
                  className="contact-input"
                  placeholder="ستاسو شمېره"
                />
              </label>
              <label>
                پیغام
                <textarea
                  name="message"
                  aria-label="ستاسو پیغام"
                  rows={5}
                  className="contact-input"
                  placeholder="ستاسو پیغام"
                />
              </label>
              <button type="submit" className="submit-button">لیږل</button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Contact;

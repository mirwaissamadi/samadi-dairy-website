import "../styles/info.css";

function Info() {
  const topics = [
    {
      icon: "",
      title: "د لبنیاتو تاریخ",
      description: "د لبنیاتو صنعت زوړ دی او د هر ژوند لپاره د تغذیې مهم ځاي لري، زموږ په سیمه کې هم د دې محصولاتو ارزښت لوړ دی.",
    },
    {
      icon: "",
      title: "لاکتوز شیدې",
      description: "لاکتوز شیدو کې طبیعي شکر موجود وي چې د بدن د انرژي لپاره مهم دی، خو ځینې خلکو ته حساسیت ورکوي.",
    },
    {
      icon: "",
      title: "لاکتوز فری شیدې",
      description: "د حساسیت لرونکو لپاره ځانګړې ټولنېزې شیدې چې لاکتوز یې لږ یا هیڅ ندی، خو خوند او تغذیه یې پوره دی.",
    },
    {
      icon: "",
      title: "مستې",
      description: "مستې د هاضمې لپاره غوره دي او پروټین، کلسیم او پروبیوټیک مواد لري چې روغتیا ښه کوي.",
    },
    {
      icon: "",
      title: "پنیر",
      description: "پنیر د شیدو یو خورا خوندور محصول دی چې د پروټین او کلسیم ښه منبع دی او د ډوډۍ خوند لوړوي.",
    },
    {
      icon: "",
      title: "کوچ",
      description: "کوچ د پخلي، نان، او ډوډۍ لپاره مهم توکی دی چې خوند او غذائیت دواړه وړاندې کوي.",
    },
    {
      icon: "",
      title: "مصلح شیدې",
      description: "مصلح شیدې د لږو کالوريو او صحي فیټ ترمنځ یو مناسب انتخاب دی، د روغتيایي ژوند لپاره ښه انتخاب دی.",
    },
  ];

  return (
    <div className="info-page">
      <section className="info-hero">
        <h1>معلوماتي برخه</h1>
        <p>هر یو معلومات زموږ د لبنیاتو د محصولاتو پوهه کې مرسته کوي او د صحتمند انتخابونو لپاره لارې چارې وړاندې کوي.</p>
      </section>
      <section className="info-content">
        <div className="info-grid">
          {topics.map((item) => (
            <article className="info-card" key={item.title}>
              <span>{item.icon}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Info;

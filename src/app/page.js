'use client';

import { useEffect, useRef, useState } from 'react';

const TICKERS = [
  {ticker:'SPX',price:'5,611.85',chg:'+1.30%',up:true},
  {ticker:'NDX',price:'19,812.34',chg:'+1.72%',up:true},
  {ticker:'DJI',price:'42,381.20',chg:'+0.94%',up:true},
  {ticker:'BTCUSD',price:'96,432.10',chg:'+1.30%',up:true},
  {ticker:'ETHUSD',price:'3,219.50',chg:'+2.14%',up:true},
  {ticker:'XAUUSD',price:'3,284.60',chg:'-0.42%',up:false},
  {ticker:'EURUSD',price:'1.0823',chg:'-0.19%',up:false},
  {ticker:'AAPL',price:'211.45',chg:'+1.54%',up:true},
  {ticker:'TSLA',price:'296.32',chg:'+3.21%',up:true},
  {ticker:'NVDA',price:'1,082.10',chg:'+2.87%',up:true},
];

const INDICES = [
  {icon:'📊',name:'Nasdaq 100',ticker:'NDX',price:'19,812',chg:'+1.72%',up:true},
  {icon:'🗼',name:'Japan 225',ticker:'NI225',price:'39,012',chg:'-0.32%',up:false},
  {icon:'🇨🇳',name:'SSE Composite',ticker:'000001',price:'3,321',chg:'+0.54%',up:true},
  {icon:'🇬🇧',name:'FTSE 100',ticker:'UKX',price:'8,612',chg:'+0.21%',up:true},
  {icon:'🇩🇪',name:'DAX',ticker:'DAX',price:'22,418',chg:'+1.03%',up:true},
];

const IDEAS = [
  {title:'Alphabet Posts Blowout Earnings as Stock Hits Record',author:'TradingView',symbol:'GOOGL',direction:'Long',color:'#26a69a',bg:'rgba(38,166,154,0.15)'},
  {title:'Oil is set up to go lower but you need to wait',author:'ScottBogatin',symbol:'CL1!',direction:'Short',color:'#ef5350',bg:'rgba(239,83,80,0.15)'},
  {title:'XAUUSD (GOLD): Get Ready For Swing Sell!',author:'Setupsfx_',symbol:'XAUUSD',direction:'Short',color:'#ef5350',bg:'rgba(239,83,80,0.15)'},
];

const FEATURES = [
  {icon:'📈',title:'Advanced Charts',desc:'100+ drawing tools, 400+ indicators, and multi-chart layouts for deep technical analysis.'},
  {icon:'🔔',title:'Smart Alerts',desc:'Get notified by email, SMS, or webhook when price, indicator, or drawing conditions are met.'},
  {icon:'📰',title:'News & Analysis',desc:'Real-time news feeds, economic calendars, and market analysis from top publishers.'},
  {icon:'🤝',title:'Social Trading',desc:'Follow expert traders, share ideas, and learn from a community of millions.'},
  {icon:'🖥',title:'Multi-Device',desc:'Seamlessly switch between web, desktop, and mobile — your workspace syncs everywhere.'},
  {icon:'🔗',title:'Broker Integration',desc:'Connect to 50+ brokers and execute trades directly from your charts.'},
];

const STATS = [
  {num:'100M+',label:'Traders & Investors'},
  {num:'50+',label:'Integrated Brokers'},
  {num:'170+',label:'Countries'},
  {num:'10M+',label:'Published Ideas'},
];

const PLANS = [
  {name:'Basic',price:'Free',period:'/ forever',desc:'For traders just getting started',features:['1 chart per layout','1 indicator per chart','Standard chart types','Community access']},
  {name:'Essential',price:'$14.95',period:'/ mo',desc:'For active traders',features:['2 charts per layout','5 indicators per chart','No ads','Bar replay']},
  {name:'Plus',price:'$29.95',period:'/ mo',desc:'For serious traders',featured:true,features:['4 charts per layout','10 indicators per chart','Second-based alerts','Volume profile','Priority support']},
  {name:'Premium',price:'$59.95',period:'/ mo',desc:'For professional traders',features:['8 charts per layout','25 indicators per chart','400+ indicators','Intraday exotic data','Priority customer service']},
];

const BROKERS = [
  {name:'Interactive Brokers',color:'#e74c3c'},{name:'eToro',color:'#27ae60'},{name:'TD Ameritrade',color:'#2980b9'},
  {name:'OANDA',color:'#8e44ad'},{name:'Pepperstone',color:'#16a085'},{name:'Capital.com',color:'#f39c12'},
  {name:'Plus500',color:'#2962ff'},{name:'FXCM',color:'#e67e22'},{name:'Saxo Bank',color:'#1abc9c'},{name:'CMC Markets',color:'#c0392b'},
];

function MiniChart({ up, height = 120 }) {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const ctx = c.getContext('2d');
    const w = c.width = c.offsetWidth;
    const h = c.height = height;
    const prices = [100];
    for (let i = 1; i < 80; i++) prices.push(prices[i-1] + (Math.random()-0.5)*2 + (up?0.2:-0.2));
    const min = Math.min(...prices), max = Math.max(...prices), range = max-min||1;
    const color = up ? '#26a69a' : '#ef5350';
    ctx.clearRect(0,0,w,h);
    ctx.beginPath();
    prices.forEach((p,i) => {
      const x = (i/(prices.length-1))*w;
      const y = h - ((p-min)/range)*(h-20) - 10;
      i===0 ? ctx.moveTo(x,y) : ctx.lineTo(x,y);
    });
    ctx.lineTo(w,h); ctx.lineTo(0,h); ctx.closePath();
    const grad = ctx.createLinearGradient(0,0,0,h);
    grad.addColorStop(0, up ? 'rgba(38,166,154,0.25)' : 'rgba(239,83,80,0.25)');
    grad.addColorStop(1, 'transparent');
    ctx.fillStyle = grad; ctx.fill();
    ctx.beginPath();
    prices.forEach((p,i) => {
      const x = (i/(prices.length-1))*w;
      const y = h - ((p-min)/range)*(h-20) - 10;
      i===0 ? ctx.moveTo(x,y) : ctx.lineTo(x,y);
    });
    ctx.strokeStyle = color; ctx.lineWidth = 1.5; ctx.stroke();
  }, [up, height]);
  return <canvas ref={ref} style={{width:'100%',height}} />;
}

export default function Home() {
  const [lang, setLang] = useState('en');
  const isAr = lang === 'ar';

  return (
    <div dir={isAr ? 'rtl' : 'ltr'}>
      {/* NAV */}
      <nav className="site-nav">
        <a className="nav-logo" href="#">
          <svg width="32" height="22" viewBox="0 0 32 22" fill="none"><rect x="0" y="0" width="5" height="22" rx="1.5" fill="white"/><rect x="9" y="4" width="2" height="14" rx="1" fill="white" opacity="0.5"/><rect x="14" y="0" width="18" height="5" rx="1.5" fill="white"/><path d="M26 5 L18 22" stroke="white" strokeWidth="5" strokeLinecap="round"/></svg>
          <span className="nav-logo-text">TradingView</span>
        </a>
        <ul className="nav-links">
          <li><a href="#">{isAr?'المنتجات':'Products'}</a></li>
          <li><a href="#">{isAr?'المجتمع':'Community'}</a></li>
          <li><a href="#">{isAr?'الأسواق':'Markets'}</a></li>
          <li><a href="#">{isAr?'الوسطاء':'Brokers'}</a></li>
          <li><a href="#">{isAr?'المزيد':'More'}</a></li>
        </ul>
        <div className="nav-right">
          <button className="nav-lang" onClick={() => setLang(l => l==='en'?'ar':'en')}>🌐 {isAr?'AR':'EN'}</button>
          <a href="#" className="btn-primary">{isAr?'ابدأ الآن':'Get started'}</a>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero">
        <div className="hero-bg" />
        <div className="hero-content">
          <h1>{isAr?'انظر أولاً':'Look first'}<span className="slash"> /</span><br/>{isAr?'ثم انطلق.':'Then leap.'}</h1>
          <p className="hero-subtitle"><mark>{isAr?'أفضل الصفقات تتطلب البحث، ثم الالتزام.':'The best trades require research, then commitment.'}</mark></p>
          <div className="hero-cta-wrap">
            <a href="#" className="hero-cta">{isAr?'ابدأ مجاناً':'Get started for free'}</a>
            <div className="hero-cta-sub">{isAr?'مجاني للأبد، لا حاجة لبطاقة ائتمان':'$0 forever, no credit card required'}</div>
          </div>
        </div>
        <div className="hero-support">
          <a href="#" className="support-card">
            <div className="support-avatar">💬</div>
            <div className="support-info">
              <div className="support-name"><span className="support-pulse" />{isAr?'الدعم المباشر':'Online Support'}</div>
              <div className="support-role">{isAr?'محادثة مباشرة · ٢٤/٧':'Live Chat · 24/7'}</div>
            </div>
          </a>
          <a href="#" className="contact-btn">
            <span>💬</span>
            <span className="contact-btn-text">{isAr?'تواصل معنا':'Contact us'}</span>
          </a>
        </div>
      </section>

      {/* TICKER */}
      <div className="ticker-bar">
        <div className="ticker-scroll">
          {[...TICKERS,...TICKERS,...TICKERS].map((t,i) => (
            <div key={i} className="ticker-item">
              <span className="ticker-name">{t.ticker}</span>
              <span className="ticker-price">{t.price}</span>
              <span className={`ticker-chg ${t.up?'up':'dn'}`}>{t.chg}</span>
            </div>
          ))}
        </div>
      </div>

      {/* MARKET SUMMARY */}
      <section>
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">{isAr?'ملخص السوق':'Market summary'}</h2>
            <a href="#" className="section-link">{isAr?'عرض جميع الأسواق ←':'See all markets →'}</a>
          </div>
          <div className="market-tabs">
            <div className="tab-header">
              {['S&P 500','Crypto','Forex','Futures','Bonds'].map((t,i) => (
                <button key={t} className={`tab-btn${i===0?' active':''}`}><div className="dot" style={{background:['#2962ff','#f7931a','#26a69a','#ef5350','#9c27b0'][i]}} />{t}</button>
              ))}
            </div>
            <div className="market-grid">
              <div className="market-main">
                <div className="mkt-symbol-header">
                  <div className="mkt-icon">📊</div>
                  <div><div className="mkt-name">S&P 500 <span style={{fontSize:12,color:'var(--text2)',fontWeight:400}}>SPX</span></div><div className="mkt-ticker">SP:SPX · Index</div></div>
                </div>
                <div className="mkt-price">5,611.85</div>
                <div className="mkt-change up">+72.34 (+1.30%)</div>
                <MiniChart up={true} />
              </div>
              <div className="market-sidebar">
                <ul className="mkt-sub-list">
                  {INDICES.map((d,i) => (
                    <li key={i} className="mkt-sub-item">
                      <div className="mkt-sub-icon">{d.icon}</div>
                      <div style={{flex:1}}><div className="mkt-sub-name">{d.name}</div><div className="mkt-sub-ticker">{d.ticker}</div></div>
                      <div className="mkt-sub-right"><div className="mkt-sub-price">{d.price}</div><div className={`mkt-sub-chg ${d.up?'up':'dn'}`}>{d.chg}</div></div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* COMMUNITY IDEAS */}
      <section>
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">{isAr?'أفكار المجتمع':'Community ideas'}</h2>
            <a href="#" className="section-link">{isAr?'عرض جميع الأفكار ←':'See all ideas →'}</a>
          </div>
          <div className="ideas-tabs">
            <button className="idea-tab active">{isAr?'اختيارات المحررين':"Editors' picks"}</button>
            <button className="idea-tab">{isAr?'الأكثر شعبية':'Popular'}</button>
            <button className="idea-tab">{isAr?'المتابَعون':'Following'}</button>
          </div>
          <div className="ideas-grid">
            {IDEAS.map((idea,i) => (
              <div key={i} className="idea-card">
                <div className="idea-thumb">
                  <MiniChart up={idea.direction==='Long'} height={140} />
                  <div className="idea-direction" style={{background:idea.bg,color:idea.color}}>{idea.direction}</div>
                </div>
                <div className="idea-title">{idea.title}</div>
                <div className="idea-meta">
                  <div className="idea-avatar">{idea.author[0]}</div>
                  <span className="idea-author">{idea.author}</span>
                  <span style={{flex:1}} />
                  <span style={{fontSize:11,color:'var(--text2)'}}>{idea.symbol}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="features-section" style={{padding:'80px 0'}}>
        <div className="container" style={{textAlign:'center'}}>
          <h2 style={{fontSize:34,fontWeight:800,color:'#fff',letterSpacing:-1,marginBottom:12}}>{isAr?'كل ما تحتاجه للتداول':'Everything you need to trade'}</h2>
          <p style={{color:'var(--text2)',fontSize:15}}>{isAr?'أدوات احترافية يثق بها أكثر من 100 مليون متداول.':'Professional-grade tools trusted by 100M+ traders worldwide.'}</p>
        </div>
        <div className="features-grid">
          {FEATURES.map((f,i) => (
            <div key={i} className="feature-card">
              <div className="feature-icon">{f.icon}</div>
              <div className="feature-title">{f.title}</div>
              <div className="feature-desc">{f.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* STATS */}
      <section className="stats-section">
        <div className="container">
          <h2 style={{fontSize:34,fontWeight:800,color:'#fff',letterSpacing:-1}}>{isAr?'موثوق عالمياً':'Trusted worldwide'}</h2>
          <div className="stats-grid">
            {STATS.map((s,i) => (<div key={i}><div className="stat-num">{s.num}</div><div className="stat-label">{s.label}</div></div>))}
          </div>
        </div>
      </section>

      {/* PLANS */}
      <section className="plans-section" style={{padding:'80px 0'}}>
        <div className="container" style={{textAlign:'center'}}>
          <h2 style={{fontSize:34,fontWeight:800,color:'#fff',letterSpacing:-1,marginBottom:12}}>{isAr?'اختر خطتك':'Choose your plan'}</h2>
          <p style={{color:'var(--text2)'}}>{isAr?'ترقية في أي وقت. بدون قيود.':'Upgrade anytime. No lock-ins.'}</p>
          <div className="plans-grid">
            {PLANS.map((p,i) => (
              <div key={i} className={`plan-card${p.featured?' featured':''}`}>
                {p.featured && <div className="plan-badge">{isAr?'الأكثر شعبية':'Most popular'}</div>}
                <div className="plan-name">{p.name}</div>
                <div className="plan-price">{p.price} <span>{p.period}</span></div>
                <div className="plan-desc">{p.desc}</div>
                <a href="#" className={`plan-cta ${p.featured?'plan-cta-blue':'plan-cta-outline'}`}>{i===0?(isAr?'ابدأ الآن':'Get started'):(isAr?'تجربة مجانية':'Start free trial')}</a>
                <ul className="plan-features">{p.features.map((f,j) => <li key={j}>{f}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BROKERS */}
      <section>
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">{isAr?'تداول مع وسيطك':'Trade with your broker'}</h2>
            <a href="#" className="section-link">{isAr?'عرض الوسطاء ←':'See all brokers →'}</a>
          </div>
          <div className="brokers-grid">
            {BROKERS.map((b,i) => (
              <div key={i} className="broker-card">
                <div className="broker-logo" style={{background:`${b.color}22`,color:b.color}}>{b.name.split(' ').map(w=>w[0]).join('')}</div>
                <div className="broker-name">{b.name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* APP */}
      <section className="app-section" style={{padding:'80px 0'}}>
        <div className="container">
          <div className="app-inner">
            <div>
              <h2 className="app-title">{isAr?'الأسواق في جيبك':'Markets in your pocket'}</h2>
              <p className="app-desc">{isAr?'تتبع محفظتك واحصل على تنبيهات الأسعار أثناء التنقل.':'Track your portfolio, get price alerts, and follow trading ideas on the go.'}</p>
              <div className="app-btns">
                <a href="#" className="app-btn"><div className="app-btn-icon">🍎</div><div><div className="app-btn-sub">Download on the</div><div className="app-btn-name">App Store</div></div></a>
                <a href="#" className="app-btn"><div className="app-btn-icon">▶</div><div><div className="app-btn-sub">Get it on</div><div className="app-btn-name">Google Play</div></div></a>
              </div>
            </div>
            <div style={{textAlign:'center'}}>
              <div style={{background:'var(--bg)',border:'1px solid var(--border)',borderRadius:16,overflow:'hidden',maxWidth:280,margin:'0 auto'}}>
                <div style={{background:'var(--bg2)',padding:'12px 16px',borderBottom:'1px solid var(--border)',display:'flex',justifyContent:'space-between'}}>
                  <span style={{fontSize:12,fontWeight:700,color:'#fff'}}>BTCUSD</span>
                  <span className="up" style={{fontSize:12}}>$96,432 ▲</span>
                </div>
                <div style={{padding:16}}><MiniChart up={true} height={320} /></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <div className="footer-logo">
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none"><rect width="24" height="24" rx="4" fill="#2962FF"/><path d="M4 17L8 12L12 14.5L16 8L20 12" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                <span className="footer-logo-text">TradingView</span>
              </div>
              <p className="footer-tagline">Track all markets. Analyze financial data. Connect with the trading community.</p>
              <div className="footer-socials">{['𝕏','in','f','▶','📷'].map((s,i) => <button key={i} className="social-btn">{s}</button>)}</div>
            </div>
            {[{t:'Products',l:['Chart','Screener','Data','Calendar','Pine Script']},{t:'Community',l:['Ideas','Scripts','Streams',"Editors' Picks"]},{t:'Company',l:['About','Blog','Careers','Media Kit']},{t:'Support',l:['Help Center','Feature Request','Contact Us']}].map((col,i) => (
              <div key={i}><div className="footer-col-title">{col.t}</div><ul className="footer-links">{col.l.map((l,j) => <li key={j}><a href="#">{l}</a></li>)}</ul></div>
            ))}
          </div>
          <div className="footer-bottom">
            <div className="footer-copy">© 2025 TradingView, Inc.</div>
            <div className="footer-legal"><a href="#">Privacy</a><a href="#">Terms</a><a href="#">Cookies</a></div>
          </div>
        </div>
      </footer>
    </div>
  );
}

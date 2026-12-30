import React, { useEffect, useState } from 'react';

const files = [
  'WhatsApp Image 2026-12-30 at 6.06.41 PM (1).jpeg','WhatsApp Image 2026-12-30 at 6.06.41 PM.jpeg','WhatsApp Image 2026-12-30 at 6.06.42 PM.jpeg','WhatsApp Image 2026-12-30 at 6.27.23 PM.jpeg','WhatsApp Image 2026-12-30 at 6.27.24 PM.jpeg','WhatsApp Image 2026-12-30 at 6.27.25 PM (1).jpeg','WhatsApp Image 2026-12-30 at 6.27.25 PM.jpeg','WhatsApp Image 2026-12-30 at 6.27.26 PM.jpeg','WhatsApp Image 2026-12-30 at 6.27.27 PM (1).jpeg','WhatsApp Image 2026-12-30 at 6.27.27 PM.jpeg','WhatsApp Image 2026-12-30 at 6.27.29 PM.jpeg','WhatsApp Image 2026-12-30 at 6.27.30 PM.jpeg','WhatsApp Image 2026-12-30 at 6.27.31 PM.jpeg','WhatsApp Image 2026-12-30 at 6.27.32 PM (1).jpeg','WhatsApp Image 2026-12-30 at 6.27.32 PM.jpeg','WhatsApp Image 2026-12-30 at 6.27.33 PM.jpeg','WhatsApp Image 2026-12-30 at 6.27.34 PM.jpeg','WhatsApp Image 2026-12-30 at 6.27.35 PM.jpeg','WhatsApp Image 2026-12-30 at 6.27.36 PM.jpeg','WhatsApp Image 2026-12-30 at 6.27.37 PM.jpeg','WhatsApp Image 2026-12-30 at 6.27.38 PM (1).jpeg','WhatsApp Image 2026-12-30 at 6.27.38 PM.jpeg','WhatsApp Image 2026-12-30 at 6.27.39 PM.jpeg','WhatsApp Image 2026-12-30 at 6.27.40 PM.jpeg','WhatsApp Image 2026-12-30 at 6.27.41 PM.jpeg','WhatsApp Image 2026-12-30 at 6.27.42 PM.jpeg','WhatsApp Image 2026-12-30 at 6.27.43 PM.jpeg','WhatsApp Image 2026-12-30 at 6.27.44 PM (1).jpeg','WhatsApp Image 2026-12-30 at 6.27.44 PM.jpeg','WhatsApp Image 2026-12-30 at 6.27.45 PM (1).jpeg','WhatsApp Image 2026-12-30 at 6.27.45 PM (2).jpeg','WhatsApp Image 2026-12-30 at 6.27.45 PM.jpeg','WhatsApp Image 2026-12-30 at 6.27.46 PM.jpeg','WhatsApp Image 2026-12-30 at 6.27.47 PM (1).jpeg','WhatsApp Image 2026-12-30 at 6.27.47 PM.jpeg','WhatsApp Image 2026-12-30 at 6.27.48 PM (1).jpeg','WhatsApp Image 2026-12-30 at 6.27.48 PM (2).jpeg','WhatsApp Image 2026-12-30 at 6.27.48 PM.jpeg','WhatsApp Image 2026-12-30 at 6.27.50 PM.jpeg','WhatsApp Image 2026-12-30 at 6.27.59 PM.jpeg'
];

const stories = [
  ['Stone After Sunset','Architecture'],['The Blue Hour Move','Street'],['Coastal Road','Journey'],['Where Light Arrives','Architecture'],['Under the Dome','Place'],['A Path Across Water','Place'],['Night Holds Its Edge','Landscape'],['Sacred Geometry','Architecture'],['Beyond the Wall','Discovery'],['The Long Horizon','Solitude'],['Fire Against Stone','Landscape'],['At the River','People'],['Sea at the Edge','Journey'],['Open Sky','Weather'],['Dinner at Dusk','Life'],['A Room of Direction','Place'],['Blue Flame','Light'],['Looking Up','Architecture'],['A Giant Presence','People'],['The South Arch','Architecture'],['Inside the Burn','Discovery'],['A Passing Balloon','Sky'],['When the Flame Falls','Light'],['Palm Shadows','Place'],['Corridor of Light','Architecture'],['The Waiting Figure','People'],['The Blue Drop','Weather'],['Red by September','Nature'],['Above the Clouds','Landscape'],['Heat in the Walls','Light'],['Where the Land Ends','Discovery'],['City in the Morning','Weather'],['Deep in the Trees','Journey'],['Facing the Sea','People'],['A Quiet Shore','Landscape'],['At the Cliff Edge','Journey'],['Still Life in Red','Nature'],['Earth, Moss, Time','Nature'],['Leaf and Light','Nature'],['A Working Day','Life']
];

const orientation = [
  'portrait','portrait','portrait','portrait','portrait','portrait','portrait','portrait','portrait','landscape','portrait','portrait','portrait','portrait','portrait','portrait','portrait','portrait','portrait','portrait','portrait','portrait','portrait','portrait','portrait','portrait','portrait','portrait','landscape','portrait','portrait','landscape','portrait','portrait','landscape','square','landscape','portrait','portrait','landscape'
];

const Magazine: React.FC = () => {
  const [selected, setSelected] = useState<number | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => { document.body.style.overflow = selected === null ? '' : 'hidden'; }, [selected]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (selected === null) return;
      if (event.key === 'Escape') setSelected(null);
      if (event.key === 'ArrowRight') setSelected((value) => value === null ? null : (value + 1) % files.length);
      if (event.key === 'ArrowLeft') setSelected((value) => value === null ? null : (value - 1 + files.length) % files.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selected]);

  const move = (step: number) => setSelected((value) => value === null ? null : (value + step + files.length) % files.length);

  return (
    <>
      <header className="masthead" id="top">
        <a className="identity" href="#top"><span>PARALLAX</span><small>VISUAL JOURNAL</small></a>
        <nav className={menuOpen ? 'open' : ''}><a href="#stories">Stories</a><a href="#archive">Archive</a><a href="#contact">Contact</a></nav>
        <div className="issue">ISSUE 01<br/><b>2026</b></div>
        <button className="menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Open menu"><span/><span/></button>
      </header>

      <main>
        <section className="cover">
          <div className="cover-title"><p>Field notes / Vol. 01</p><h1>Things we<br/><em>almost miss.</em></h1></div>
          <button className="cover-photo" onClick={() => setSelected(0)} aria-label="Open cover photograph"><img src={`/edited/${encodeURIComponent(files[0])}`} alt="Stone architecture after sunset"/><span>01</span></button>
        </section>

        <section className="contents" id="stories">
          <div className="section-label"><span>01</span><p>In this issue</p></div>
          <div className="contents-grid">
            <button onClick={() => setSelected(7)}><span>02</span><b>Stone & Silence</b><small>Architecture / 08 frames</small></button>
            <button onClick={() => setSelected(23)}><span>03</span><b>Water & Weather</b><small>Open horizons / 12 frames</small></button>
            <button onClick={() => setSelected(27)}><span>04</span><b>Small Signals</b><small>Nature / detail / 09 frames</small></button>
          </div>
        </section>

        <section className="story" id="archive">
          <div className="story-head"><p>01 / Stone & Silence</p><p>INDIA / 2026</p></div>
          <div className="story-grid first-spread">
            {files.slice(0, 10).map((file, i) => (
              <article className={`story-frame frame-${i}`} key={file}>
                <button onClick={() => setSelected(i)}>
                  <div className={`picture ${orientation[i]}`}><img src={`/edited/${encodeURIComponent(file)}`} alt={stories[i][0]} loading={i > 2 ? 'lazy' : 'eager'} /><b>{String(i + 1).padStart(2, '0')}</b></div>
                  <div className="caption"><h2>{stories[i][0]}</h2><p>{stories[i][1]}</p></div>
                </button>
              </article>
            ))}
          </div>
        </section>

        <section className="quote-spread"><p>“Photography begins when looking becomes attention.”</p><span>FIELD NOTE / 02</span></section>

        <section className="story">
          <div className="story-head"><p>02 / Water & Weather</p><p>ROADS / COAST / SKY</p></div>
          <div className="story-grid water-spread">
            {files.slice(10, 27).map((file, index) => {
              const i = index + 10;
              return <article className={`story-frame frame-water-${index % 6}`} key={file}><button onClick={() => setSelected(i)}><div className={`picture ${orientation[i]}`}><img src={`/edited/${encodeURIComponent(file)}`} alt={stories[i][0]} loading="lazy"/><b>{String(i + 1).padStart(2, '0')}</b></div><div className="caption"><h2>{stories[i][0]}</h2><p>{stories[i][1]}</p></div></button></article>;
            })}
          </div>
        </section>

        <section className="story">
          <div className="story-head"><p>03 / Small Signals</p><p>NATURE / DETAIL / LIFE</p></div>
          <div className="story-grid water-spread">
            {files.slice(27).map((file, index) => {
              const i = index + 27;
              return <article className={`story-frame frame-water-${index % 6}`} key={file}><button onClick={() => setSelected(i)}><div className={`picture ${orientation[i]}`}><img src={`/edited/${encodeURIComponent(file)}`} alt={stories[i][0]} loading="lazy"/><b>{String(i + 1).padStart(2, '0')}</b></div><div className="caption"><h2>{stories[i][0]}</h2><p>{stories[i][1]}</p></div></button></article>;
            })}
          </div>
        </section>

        <section className="contact" id="contact">
          <p>Commission / editorial / print</p>
          <a href="mailto:hello@example.com"><span>Start a story</span><b>↗</b></a>
        </section>
      </main>

      {selected !== null && (
        <div className="reader" role="dialog" aria-modal="true">
          <button className="reader-close" onClick={() => setSelected(null)}>Close ×</button>
          <button className="reader-arrow left" onClick={() => move(-1)} aria-label="Previous photograph">←</button>
          <figure><img src={`/edited/${encodeURIComponent(files[selected])}`} alt={stories[selected][0]}/><figcaption><span>{String(selected + 1).padStart(2, '0')} / 40</span><div><h2>{stories[selected][0]}</h2><p>{stories[selected][1]}</p></div></figcaption></figure>
          <button className="reader-arrow right" onClick={() => move(1)} aria-label="Next photograph">→</button>
        </div>
      )}

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600&family=DM+Serif+Display:ital@0;1&display=swap');
        :root{--paper:#f3f0e7;--ink:#171712;--red:#dc3828;--line:#aaa79d;--yellow:#f4cf3e}*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;background:var(--paper);color:var(--ink);font-family:'Manrope',sans-serif}button,a{color:inherit}.masthead{height:92px;padding:0 3.2vw;display:grid;grid-template-columns:1fr auto 82px;align-items:center;border-bottom:1px solid var(--ink);position:relative}.identity{text-decoration:none;display:grid}.identity span{font-family:'DM Serif Display',serif;font-size:29px;line-height:.9}.identity small{font-size:8px;letter-spacing:.22em;margin-top:7px}.masthead nav{display:flex;gap:36px;font-size:11px;text-transform:uppercase}.masthead nav a{text-decoration:none}.issue{justify-self:end;font-family:'DM Serif Display',serif;font-size:11px;line-height:1.1;text-align:right;border-left:1px solid var(--ink);height:42px;padding-left:18px}.issue b{color:var(--red)}.menu{display:none}.cover{min-height:calc(100vh - 92px);display:grid;grid-template-columns:38% 62%;padding:3.2vw}.cover-title{display:flex;flex-direction:column;justify-content:space-between;padding:8px 3vw 12px 0}.cover-title p,.section-label p,.story-head p{font-size:9px;text-transform:uppercase;letter-spacing:.16em}.cover-title h1{font-family:'DM Serif Display',serif;font-size:clamp(72px,8.7vw,150px);font-weight:400;line-height:.78;margin:0 0 15vh}.cover-title h1 em{color:var(--red)}.cover-photo{border:0;background:none;padding:0;position:relative;overflow:hidden;cursor:pointer}.cover-photo img{width:100%;height:100%;object-fit:cover}.cover-photo span{position:absolute;right:18px;bottom:18px;width:50px;height:50px;border-radius:50%;background:var(--yellow);display:grid;place-items:center;font-size:11px}.contents{padding:3.2vw;border-top:1px solid var(--ink)}.section-label{display:flex;justify-content:space-between;align-items:flex-start;border-bottom:1px solid var(--ink);padding-bottom:10px}.section-label span{font-family:'DM Serif Display',serif;font-size:24px}.contents-grid{display:grid;grid-template-columns:repeat(3,1fr)}.contents-grid button{border:0;border-right:1px solid var(--line);background:none;text-align:left;min-height:170px;padding:28px 24px 18px 0;display:grid;grid-template-columns:60px 1fr;cursor:pointer}.contents-grid button:last-child{border-right:0;padding-left:24px}.contents-grid button:nth-child(2){padding-left:24px}.contents-grid button span{font-size:9px}.contents-grid button b{font-family:'DM Serif Display',serif;font-size:28px;font-weight:400}.contents-grid button small{grid-column:2;font-size:9px;text-transform:uppercase;color:#68685f}.story{padding:3.2vw 3.2vw 9vw}.story-head{display:flex;justify-content:space-between;border-top:1px solid var(--ink);padding-top:9px;margin-bottom:38px}.story-grid{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:20px}.story-frame button{width:100%;border:0;padding:0;background:none;text-align:left;cursor:pointer}.picture{position:relative;overflow:hidden;background:#ddd}.picture img{display:block;width:100%;height:100%;object-fit:cover;transition:transform .65s cubic-bezier(.2,.7,.2,1)}.picture:hover img{transform:scale(1.015)}.picture b{position:absolute;left:10px;top:10px;background:var(--paper);width:36px;height:36px;border-radius:50%;display:grid;place-items:center;font-size:9px}.picture.portrait{aspect-ratio:4/5}.picture.landscape{aspect-ratio:16/10}.picture.square{aspect-ratio:1}.caption{display:grid;grid-template-columns:1fr auto;gap:10px;border-top:1px solid var(--ink);margin-top:9px;padding-top:8px}.caption h2{font-family:'DM Serif Display',serif;font-size:18px;line-height:1;margin:0;font-weight:400}.caption p{font-size:8px;text-transform:uppercase;margin:3px 0 0}.frame-0{grid-column:1/span 5}.frame-1{grid-column:7/span 3;margin-top:140px}.frame-2{grid-column:10/span 3}.frame-3{grid-column:1/span 3;margin-top:50px}.frame-4{grid-column:5/span 4}.frame-5{grid-column:9/span 4;margin-top:-90px}.frame-6{grid-column:1/span 7;margin-top:30px}.frame-7{grid-column:9/span 4;margin-top:190px}.frame-8{grid-column:1/span 4}.frame-9{grid-column:6/span 7;margin-top:-20px}.frame-water-0{grid-column:1/span 4}.frame-water-1{grid-column:5/span 8;margin-top:110px}.frame-water-2{grid-column:1/span 3;margin-top:-40px}.frame-water-3{grid-column:4/span 5}.frame-water-4{grid-column:9/span 4;margin-top:180px}.frame-water-5{grid-column:1/span 6}.quote-spread{min-height:54vh;margin:0 3.2vw 7vw;border-top:1px solid var(--ink);border-bottom:1px solid var(--ink);display:flex;flex-direction:column;justify-content:center;position:relative}.quote-spread p{font-family:'DM Serif Display',serif;font-size:clamp(48px,7vw,108px);line-height:.9;max-width:1050px;margin:0}.quote-spread span{position:absolute;right:0;bottom:18px;font-size:9px}.contact{background:var(--ink);color:var(--paper);min-height:44vh;padding:3.2vw;display:flex;flex-direction:column;justify-content:space-between}.contact>p{font-size:9px;text-transform:uppercase}.contact a{border-top:1px solid #55554f;padding-top:18px;text-decoration:none;display:flex;justify-content:space-between;align-items:flex-end}.contact a span{font-family:'DM Serif Display',serif;font-size:clamp(70px,9vw,140px);line-height:.8}.contact a b{color:var(--yellow);font-size:42px}.reader{position:fixed;inset:0;z-index:100;background:rgba(243,240,231,.98);display:grid;grid-template-columns:70px 1fr 70px;align-items:center;padding:18px}.reader figure{height:calc(100vh - 36px);margin:0;display:grid;grid-template-rows:minmax(0,1fr) 62px}.reader figure>img{width:100%;height:100%;min-height:0;object-fit:contain}.reader figcaption{display:flex;justify-content:space-between;align-items:flex-end;border-top:1px solid var(--ink)}.reader figcaption span{font-size:9px}.reader figcaption div{text-align:right}.reader figcaption h2{font-family:'DM Serif Display',serif;font-size:22px;margin:0}.reader figcaption p{font-size:8px;text-transform:uppercase;margin:4px 0 0}.reader-close{position:absolute;right:20px;top:14px;border:0;background:var(--paper);z-index:2;font-size:9px;text-transform:uppercase}.reader-arrow{border:0;background:none;font-size:26px;height:60px;cursor:pointer}@media(max-width:760px){.masthead{height:68px;padding:0 18px;grid-template-columns:1fr 42px}.identity span{font-size:23px}.issue{display:none}.masthead nav{display:none;position:absolute;z-index:20;top:68px;left:0;right:0;background:var(--paper);border-bottom:1px solid var(--ink);padding:18px}.masthead nav.open{display:flex;flex-direction:column;gap:16px}.menu{display:block;border:0;background:none;width:42px;height:42px}.menu span{display:block;height:1px;background:var(--ink);margin:6px}.cover{min-height:auto;grid-template-columns:1fr;padding:18px}.cover-title{min-height:42vh}.cover-title h1{font-size:19vw;margin:0 0 20px}.cover-photo{height:52vh}.contents{padding:18px}.contents-grid{grid-template-columns:1fr}.contents-grid button,.contents-grid button:nth-child(2),.contents-grid button:last-child{border-right:0;border-bottom:1px solid var(--line);min-height:110px;padding:18px 0}.contents-grid button:last-child{border-bottom:0}.story{padding:18px 18px 70px}.story-grid{grid-template-columns:1fr 1fr;gap:12px}.story-frame,.frame-0,.frame-1,.frame-2,.frame-3,.frame-4,.frame-5,.frame-6,.frame-7,.frame-8,.frame-9,.frame-water-0,.frame-water-1,.frame-water-2,.frame-water-3,.frame-water-4,.frame-water-5{grid-column:span 1;margin-top:0}.story-frame:nth-child(3n){grid-column:span 2}.caption h2{font-size:14px}.picture.portrait{aspect-ratio:4/5}.picture.landscape{aspect-ratio:4/3}.quote-spread{margin:0 18px 70px;min-height:44vh}.quote-spread p{font-size:13vw}.contact{min-height:38vh;padding:18px}.contact a span{font-size:16vw}.reader{grid-template-columns:44px 1fr 44px;padding:8px}.reader figure{height:calc(100vh - 16px)}.reader figcaption{height:74px}.reader figcaption h2{font-size:17px}.reader figcaption div{max-width:190px}}
      `}</style>
    </>
  );
};

export default Magazine;

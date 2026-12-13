import { useState } from "react";
import {
  Activity, ArrowDown, ArrowRight, ArrowUpRight, BadgeCheck, CalendarHeart,
  ChevronDown, Droplet, HeartHandshake, Hospital, Menu, Search, ShieldCheck,
  Users, X
} from "lucide-react";

const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [bloodGroup, setBloodGroup] = useState("");
  const [city, setCity] = useState("");
  const [searchMessage, setSearchMessage] = useState("");

  function handleSearch(event) {
    event.preventDefault();
    if (!bloodGroup || !city.trim()) {
      setSearchMessage("Choose a blood group and enter a city to continue.");
      return;
    }
    setSearchMessage("Your search details are ready. Donor search will be connected to the database in the next development step.");
  }

  return (
    <div className="site-shell">
      <div className="top-strip">
        <span><span className="live-dot" /> A community that shows up when it matters</span>
        <a href="#how-it-works">Learn how it works <ArrowUpRight size={14} /></a>
      </div>

      <header className="site-header">
        <a className="brand" href="#home" aria-label="BloodLife home">
          <span className="brand-mark"><Droplet size={23} fill="currentColor" /></span>
          <span>blood<span className="brand-accent">life</span><small>GIVE THE GIFT OF LIFE</small></span>
        </a>
        <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
          {menuOpen ? <X /> : <Menu />}
        </button>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="#how-it-works" onClick={() => setMenuOpen(false)}>How it works</a>
          <a href="#find-donors" onClick={() => setMenuOpen(false)}>Find donors</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About us</a>
        </nav>
        <div className="header-actions">
          <a className="login-link" href="#login">Log in</a>
          <a className="button button-dark button-small" href="#become-donor">Become a donor <ArrowUpRight size={16} /></a>
        </div>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-line" /> THE POWER TO SAVE A LIFE</div>
            <h1>One small act.<br /><span>A lifetime</span> of impact.</h1>
            <p className="hero-description">A blood donation can mean another birthday, another hug, another tomorrow. Be the reason someone gets one more chance.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#become-donor">I want to donate <ArrowRight size={18} /></a>
              <a className="text-link" href="#find-donors">Find a donor <ArrowUpRight size={17} /></a>
            </div>
            <div className="trust-row">
              <div className="avatar-stack" aria-hidden="true"><span>J</span><span>A</span><span>M</span><span>+</span></div>
              <div><strong>Small acts create big change.</strong><small>Join a community built on kindness.</small></div>
            </div>
          </div>

          <div className="hero-art" aria-label="Illustration representing blood donation">
            <div className="art-orbit orbit-one" />
            <div className="art-orbit orbit-two" />
            <div className="art-sun" />
            <div className="hero-card card-top"><span className="mini-icon"><HeartHandshake size={17} /></span><span><b>Give hope</b><small>Be someone's hero</small></span><BadgeCheck className="card-check" size={19} /></div>
            <div className="drop-wrap"><Droplet className="big-drop" size={184} strokeWidth={1.1} fill="currentColor" /><HeartHandshake className="drop-heart" size={52} strokeWidth={1.6} /></div>
            <div className="hero-card card-bottom"><span className="mini-icon pale"><Activity size={18} /></span><span><b>Every drop counts</b><small>Your kindness saves lives</small></span></div>
            <span className="sparkle sparkle-one">✳</span><span className="sparkle sparkle-two">✦</span>
            <div className="art-caption">DONATE BLOOD. SHARE LIFE.</div>
          </div>
        </section>

        <section className="search-section section-wrap" id="find-donors">
          <div className="search-intro">
            <span className="section-kicker">NEED BLOOD?</span>
            <h2>Let's find a helping hand.</h2>
            <p>Start with the blood group and location you need.</p>
          </div>
          <form className="donor-search" onSubmit={handleSearch}>
            <label><span>Blood group</span><div className="select-wrap"><Droplet size={17} /><select value={bloodGroup} onChange={(e) => setBloodGroup(e.target.value)}><option value="">Select blood group</option>{bloodGroups.map((group) => <option key={group}>{group}</option>)}</select><ChevronDown size={16} /></div></label>
            <label><span>City or location</span><div className="input-wrap"><Search size={17} /><input value={city} onChange={(e) => setCity(e.target.value)} placeholder="e.g. Kochi, Kerala" /></div></label>
            <button className="button button-dark search-button" type="submit">Search donors <ArrowRight size={17} /></button>
            {searchMessage && <p className="search-message" role="status">{searchMessage}</p>}
          </form>
        </section>

        <section className="impact-section section-wrap" id="about">
          <div className="impact-heading">
            <span className="section-kicker">WHY BLOODLIFE</span>
            <h2>Making it easier<br />to show up for others.</h2>
          </div>
          <p className="impact-description">Finding a donor shouldn't feel difficult when every minute matters. We're building a simple space that brings donors, patients and communities closer.</p>
          <div className="impact-grid">
            <article className="impact-card"><span className="impact-icon"><Users size={22} /></span><h3>People first</h3><p>A community where willing donors and people in need can find each other.</p><a href="#become-donor">Join the community <ArrowUpRight size={15} /></a></article>
            <article className="impact-card"><span className="impact-icon"><ShieldCheck size={22} /></span><h3>Trust matters</h3><p>Thoughtful profiles and clear information help make every connection safer.</p><a href="#how-it-works">Our approach <ArrowUpRight size={15} /></a></article>
            <article className="impact-card"><span className="impact-icon"><Hospital size={22} /></span><h3>Closer to care</h3><p>Discover nearby donation centres and take the next step with confidence.</p><a href="#centres">Explore centres <ArrowUpRight size={15} /></a></article>
          </div>
        </section>

        <section className="how-section" id="how-it-works">
          <div className="section-wrap how-inner">
            <div><span className="section-kicker light-kicker">A SIMPLE WAY TO HELP</span><h2>Three steps.<br />One powerful difference.</h2><p>Whether you're here to donate or looking for help, getting started is simple.</p></div>
            <div className="steps-list">
              <article><span>01</span><div><h3>Create your profile</h3><p>Register with your basic details and blood group.</p></div></article>
              <article><span>02</span><div><h3>Find your connection</h3><p>Search for donors or let people know you're ready to help.</p></div></article>
              <article><span>03</span><div><h3>Make a difference</h3><p>Connect and coordinate the next steps responsibly.</p></div></article>
            </div>
          </div>
        </section>

        <section className="cta-section section-wrap" id="become-donor">
          <div className="cta-icon"><Droplet size={32} fill="currentColor" /></div>
          <div><span className="section-kicker">YOUR NEXT STEP STARTS HERE</span><h2>Someone out there needs<br />what only you can give.</h2><p>Be a donor. Be a little hope in someone's story.</p></div>
          <a className="button button-primary" href="#register">Become a donor <ArrowRight size={18} /></a>
        </section>
      </main>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#home"><span className="brand-mark"><Droplet size={21} fill="currentColor" /></span><span>blood<span className="brand-accent">life</span><small>GIVE THE GIFT OF LIFE</small></span></a>
        <p>Made with care. Every drop matters.</p>
        <span>© {new Date().getFullYear()} BloodLife</span>
      </footer>
    </div>
  );
}

export default App;
import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

// Password Generator Component
function PasswordGenerator() {
  const [password, setPassword] = useState("");
  const [length, setLength] = useState(12);
  const [copied, setCopied] = useState(false);

  function generatePassword() {
    const chars =
      "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()-_=+[]{}|;:,.<>?";
    let pw = "";
    for (let i = 0; i < length; i++) {
      pw += chars[Math.floor(Math.random() * chars.length)];
    }
    setPassword(pw);
    setCopied(false);
  }

  async function copyPassword() {
    if (!password) return;
    try {
      await navigator.clipboard.writeText(password);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      alert("Copy failed. Your browser may block clipboard access.");
    }
  }

  return (
    <div className="generator-card">
      <h2>Password Generator</h2>
      <input type="text" readOnly value={password} placeholder="Click generate" />
      <div className="controls">
        <label>
          Length: <strong>{length}</strong>
        </label>
        <input type="range" min="4" max="32" value={length} onChange={(e) => setLength(Number(e.target.value))} />
      </div>
      <div className="buttons">
        <button className="btn generate" onClick={generatePassword}>Generate</button>
        <button className="btn copy" onClick={copyPassword} disabled={!password}>{copied ? "Copied!" : "Copy"}</button>
      </div>
    </div>
  );
}

// Header Component with Responsive Hamburger
function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="header">
      <nav className="nav">
        <Link to="/" className="nav-logo">SecurePass</Link>

        <ul className={`nav-links ${menuOpen ? "open" : ""}`}>
          <li><Link to="/" onClick={() => setMenuOpen(false)}>Home</Link></li>
          <li><Link to="/about" onClick={() => setMenuOpen(false)}>About</Link></li>
          <li><Link to="/contact" onClick={() => setMenuOpen(false)}>Contact</Link></li>
        </ul>

        <div className={`hamburger ${menuOpen ? "active" : ""}`} onClick={() => setMenuOpen(!menuOpen)}>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </nav>

      <style>{`
        .header { background: #4a90e2; padding: 15px 30px; box-shadow: 0 4px 6px rgba(0,0,0,0.1); }
        .nav { display: flex; justify-content: space-between; align-items: center; position: relative; }
        .nav-logo { font-size: 2rem; font-weight: bold; color: #fff; text-decoration: none; }
        .nav-links { list-style: none; display: flex; gap: 30px; }
        .nav-links li a { color: #fff; text-decoration: none; font-weight: 600; padding: 8px 12px; border-radius: 6px; transition: background 0.3s; }
        .nav-links li a:hover { background: rgba(255,255,255,0.2); }

        .hamburger { display: none; flex-direction: column; cursor: pointer; gap: 5px; }
        .hamburger span { width: 25px; height: 3px; background: #fff; border-radius: 2px; transition: 0.3s; }
        .hamburger.active span:nth-child(1) { transform: rotate(45deg) translate(5px, 5px); }
        .hamburger.active span:nth-child(2) { opacity: 0; }
        .hamburger.active span:nth-child(3) { transform: rotate(-45deg) translate(5px, -5px); }

        @media(max-width: 900px) {
          .hamburger { display: flex; }
          .nav-links {
            flex-direction: column;
            background: rgba(0,0,0,0.2);
            position: absolute;
            top: 100%;
            right: 0;
            width: 200px;
            max-height: 0;
            overflow: hidden;
            transition: max-height 0.3s ease;
            border-radius: 8px;
          }
          .nav-links.open { max-height: 500px; padding: 10px 0; }
          .nav-links li { margin: 10px 0; text-align: center; }
          .nav-links li a { display: block; font-size: 1.2rem; padding: 12px; }
        }
      `}</style>
    </header>
  );
}

// Info Section
// Info Section / Secure Password (SaaS style)
function InfoSection() {
  const features = [
    {
      title: "Random Generator",
      desc: "You don’t need to think up a new password every time. Our generator creates strong passwords automatically.",
      icon: "🔒"
    },
    {
      title: "Strong & Unique",
      desc: "Passwords are unique and random. Weak or reused passwords cause most breaches.",
      icon: "⚡"
    },
    {
      title: "Protect Your Accounts",
      desc: "Never reuse passwords. Unique passwords protect your accounts from breaches and unauthorized access.",
      icon: "🛡️"
    }
  ];

  return (
    <div className="info-section">
      <h2>Secure Passwords for Everyone</h2>
      <div className="info-grid">
        {features.map((f, idx) => (
          <div className="info-card" key={idx}>
            <div className="info-icon">{f.icon}</div>
            <h3>{f.title}</h3>
            <p>{f.desc}</p>
          </div>
        ))}
      </div>

      <style>{`
        .info-section{
          max-width:1100px; margin:80px auto; padding:0 20px; color:#fff;
        }
        .info-section h2{
          text-align:center; font-size:clamp(1.8rem,3vw,2.5rem); margin-bottom:50px;
        }
        .info-grid{
          display:grid;
          grid-template-columns:repeat(auto-fit,minmax(280px,1fr));
          gap:30px;
        }
        .info-card{
          background: rgba(255,255,255,0.1);
          backdrop-filter: blur(12px);
          padding:30px 20px;
          border-radius:20px;
          text-align:center;
          display:flex; flex-direction:column; align-items:center; gap:15px;
          transition: transform 0.3s, box-shadow 0.3s;
        }
        .info-card:hover{
          transform: translateY(-8px);
          box-shadow: 0 20px 40px rgba(0,0,0,0.3);
        }
        .info-icon{
          font-size:3rem;
          margin-bottom:10px;
        }
        .info-card h3{
          font-size:clamp(1.3rem,2vw,1.6rem);
          color:#ffd700;
        }
        .info-card p{
          font-size:clamp(1rem,1.4vw,1.2rem);
          line-height:1.8;
        }
      `}</style>
    </div>
  );
}


// FAQ Section
function FAQ() {
  const faqs = [
    { question: "What's the easiest way to create a strong password?", answer: "Use a strong password generator for unique, secure passwords." },
    { question: "What is a personal password manager?", answer: "Stores all passwords securely in one place with a master password." },
    { question: "What is an enterprise password manager?", answer: "Businesses use it to manage employee passwords securely." }
  ];
  const [openIndex, setOpenIndex] = useState(null);
  const toggleFAQ = (i) => setOpenIndex(openIndex === i ? null : i);

  return (
    <div className="faq-section">
      <h2>Password Generator FAQs</h2>
      {faqs.map((faq, idx) => (
        <div className="faq-item" key={idx}>
          <div className="faq-question" onClick={() => toggleFAQ(idx)}>
            {faq.question} <span className="faq-toggle">{openIndex === idx ? "-" : "+"}</span>
          </div>
          {openIndex === idx && <div className="faq-answer">{faq.answer}</div>}
        </div>
      ))}
    </div>
  );
}

// PreFooter
// Pre-Footer (SaaS style)
function PreFooter() {
  const sections = [
    { title: "Products", links: ["Password Generator", "Username Generator", "1Password Products"] },
    { title: "Resources", links: ["Webinars", "Blog", "Help & Documentation"] },
    { title: "Managers", links: ["Personal Password Manager", "Enterprise Password Manager"] },
  ];

  return (
    <footer className="pre-footer">
      <div className="pre-footer-grid">
        {sections.map((sec, idx) => (
          <div className="pre-footer-section" key={idx}>
            <h4>{sec.title}</h4>
            {sec.links.map((link, i) => (
              <p key={i} className="pre-footer-link">{link}</p>
            ))}
          </div>
        ))}
      </div>

      <style>{`
        .pre-footer{
          max-width:1200px;
          margin:80px auto 20px auto;
          padding:50px 20px;
          background: rgba(0,0,0,0.3);
          border-radius:16px;
          color:#fff;
        }
        .pre-footer-grid{
          display:grid;
          grid-template-columns:repeat(auto-fit,minmax(200px,1fr));
          gap:30px;
        }
        .pre-footer-section h4{
          font-size:clamp(1.3rem,2vw,1.6rem);
          margin-bottom:15px;
          color:#ffd700;
        }
        .pre-footer-link{
          font-size:1rem;
          margin:8px 0;
          cursor:pointer;
          transition: color 0.3s, transform 0.3s;
        }
        .pre-footer-link:hover{
          color:#ffec99;
          transform: translateX(5px);
        }

        @media(max-width:900px){
          .pre-footer{
            padding:30px 15px;
          }
          .pre-footer-grid{
            grid-template-columns:1fr;
            gap:20px;
          }
        }
      `}</style>
    </footer>
  );
}


// About Page
// About Page - Professional SaaS Style
function About() {
  const features = [
    {
      title: "Strong, Random Passwords",
      desc: "Our generator creates passwords that are completely random and secure, protecting your accounts from breaches.",
      icon: "🔒"
    },
    {
      title: "Easy to Use",
      desc: "No technical knowledge required. Generate, copy, and use your passwords instantly.",
      icon: "⚡"
    },
    {
      title: "Reliable Security",
      desc: "We don’t store your passwords. Everything is generated on your device, keeping your data safe.",
      icon: "🛡️"
    }
  ];

  return (
    <div className="about-page" style={{ color: "#fff", padding: "60px 20px", minHeight: "80vh", maxWidth: "1200px", margin: "auto" }}>
      <h1 style={{ fontSize: "3rem", textAlign: "center", marginBottom: "40px" }}>About SecurePass</h1>

      <p style={{ fontSize: "1.4rem", lineHeight: 1.8, textAlign: "center", marginBottom: "40px" }}>
        SecurePass is your trusted companion for generating strong, secure, and unique passwords in seconds. 
        We aim to make online security simple, fast, and accessible for everyone—from individuals to businesses.
      </p>

      <div className="about-features" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))", gap: "30px" }}>
        {features.map((f, idx) => (
          <div key={idx} style={{ background: "rgba(255,255,255,0.1)", backdropFilter: "blur(12px)", borderRadius: "20px", padding: "30px 20px", textAlign: "center", display: "flex", flexDirection: "column", gap: "15px", transition: "transform 0.3s, box-shadow 0.3s" }}
            onMouseEnter={(e)=>{e.currentTarget.style.transform="translateY(-10px)"; e.currentTarget.style.boxShadow="0 20px 40px rgba(0,0,0,0.3)";}}
            onMouseLeave={(e)=>{e.currentTarget.style.transform="translateY(0)"; e.currentTarget.style.boxShadow="none";}}
          >
            <div style={{ fontSize: "3rem" }}>{f.icon}</div>
            <h3 style={{ fontSize: "1.5rem", color: "#ffd700" }}>{f.title}</h3>
            <p style={{ fontSize: "1.2rem", lineHeight: 1.6 }}>{f.desc}</p>
          </div>
        ))}
      </div>

      <div className="about-more" style={{ marginTop: "60px", textAlign: "center" }}>
        <h2 style={{ fontSize: "2rem", marginBottom: "20px" }}>Why Choose SecurePass?</h2>
        <p style={{ fontSize: "1.3rem", lineHeight: 1.8, maxWidth: "800px", margin: "auto" }}>
          In today’s digital world, weak or reused passwords are the #1 cause of account breaches. SecurePass provides a fast, reliable, and user-friendly way to generate passwords that are both strong and unique. 
          Your security is our priority: nothing is stored or tracked, everything happens locally in your browser. 
          From personal accounts to enterprise solutions, we help everyone stay protected online.
        </p>
      </div>
    </div>
  );
}


// Contact Page
function Contact() {
  return (
    <div className="page contact-page" style={{ minHeight: "50vh", padding: "60px 20px", color: "#fff", textAlign: "center", display: "flex", flexDirection: "column", justifyContent: "center", gap: "20px" }}>
      <h2 style={{ fontSize: "2.5rem", marginBottom: "20px" }}>Contact Us</h2>
      <p style={{ fontSize: "1.5rem", lineHeight: 1.8 }}>
        We’re here to help! Whether you have questions about our password generator, suggestions for new features, or need support for your account, our team is ready to assist you.
      </p>
      <p style={{ fontSize: "1.5rem", lineHeight: 1.8 }}>
        Email: <a href="mailto:support@securepass.com" style={{ color: "#ffd700", textDecoration: "underline" }}>support@securepass.com</a>
      </p>
      <p style={{ fontSize: "1.5rem", lineHeight: 1.8 }}>
        We aim to respond to all inquiries within 24 hours. Your feedback helps us make SecurePass even better and more secure for everyone.
      </p>
    </div>
  );
}


// Main App
export default function App() {
  return (
    <Router>
      <div className="app-container">
        <Header />

        <main className="main-content">
          <Routes>
            <Route path="/" element={
              <>
                <div className="landing">
                  <div className="left-content">
                    <h1>Strong. Secure. Awesome.</h1>
                    <p className="description">Try our random password generator. Protect your accounts.</p>
                  </div>
                  <div className="right-card"><PasswordGenerator /></div>
                </div>
                <InfoSection />
                <FAQ />
                <PreFooter />
              </>
            }/>
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>

        <footer className="footer">&copy; 2025 SecurePass. All rights reserved.</footer>

        <style>{`
          * { box-sizing:border-box; margin:0; padding:0; }
          html, body, #root { width:100%; font-family:'Segoe UI',sans-serif; }
          .app-container { display:flex; flex-direction:column; min-height:100vh; background: linear-gradient(135deg,#667eea,#764ba2); }

          /* Landing */
          .landing { display:flex; justify-content:space-between; align-items:center; max-width:1200px; margin:auto; padding:40px 20px; gap:40px; flex-wrap:wrap; }
          .left-content { flex:1; min-width:300px; color:#fff; }
          .left-content h1 { font-size:3rem; margin-bottom:20px; font-weight:800; }
          .left-content .description { font-size:1.5rem; line-height:1.8; color:#e0e7ff; }
          .right-card { flex:1; min-width:300px; display:flex; justify-content:center; align-items:center; }

          /* Generator Card */
          /* --- Medium Size Password Generator Card --- */
.generator-card {
  background: rgba(255, 255, 255, 0.35);
  backdrop-filter: blur(25px);
  padding: 70px 60px;       /* moderate padding */
  border-radius: 28px;
  box-shadow: 0 30px 100px rgba(0,0,0,0.65);
  width: 100%;
  max-width: 800px;          /* moderate width */
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: 35px;                 /* spacing between elements */
}

.generator-card h2 {
  font-size: clamp(2.2rem, 4.5vw, 3rem);  /* slightly bigger title */
  font-weight: 700;
}

.generator-card input[type="text"] {
  width: 100%;
  padding: 25px;             /* medium input size */
  border-radius: 16px;
  border: none;
  font-size: 1.8rem;         /* readable font */
  background: rgba(255,255,255,0.35);
  color: #fff;
}

.controls label {
  font-size: 1.4rem;
  font-weight: 600;
}

input[type="range"] {
  width: 100%;
  margin-top: 12px;
}

.buttons {
  display: flex;
  gap: 30px;
  justify-content: center;
  flex-wrap: wrap;
}

.btn {
  padding: 20px 40px;
  border-radius: 16px;
  font-size: 1.5rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.3s;
}

.btn.generate {
  background: #ffd700;
  color: #000;
}

.btn.generate:hover {
  background: #ffec99;
  transform: scale(1.1);
}

.btn.copy {
  background: rgba(255,255,255,0.9);
  color: #333;
}

.btn.copy:hover {
  background: #fff;
  transform: scale(1.1);
}

/* --- Responsive --- */
@media (max-width: 900px) {
  .generator-card {
    padding: 50px 40px;
  }
  .generator-card h2 {
    font-size: 2rem;
  }
  .generator-card input[type="text"] {
    padding: 20px;
    font-size: 1.6rem;
  }
  .controls label {
    font-size: 1.3rem;
  }
  .btn {
    padding: 15px 30px;
    font-size: 1.3rem;
  }
}


          /* Info */
          .info-section { max-width:1000px; margin:60px auto; padding:20px; color:#fff; }
          .info-section h2 { font-size:2.5rem; margin-bottom:30px; text-align:center; }
          .info-block { margin-bottom:40px; }
          .info-block h3 { font-size:1.8rem; margin-bottom:15px; color:#ffd700; }
          .info-block p { font-size:1.2rem; line-height:1.8; }

          /* FAQ */
          .faq-section { max-width:900px; margin:60px auto; padding:20px; color:#fff; }
          .faq-section h2 { font-size:2.5rem; text-align:center; margin-bottom:30px; }
          .faq-item { margin-bottom:20px; border:1px solid rgba(255,255,255,0.3); border-radius:10px; overflow:hidden; background: rgba(0,0,0,0.2);}
          .faq-question { padding:15px 20px; font-size:1.3rem; font-weight:600; cursor:pointer; display:flex; justify-content:space-between; align-items:center; }
          .faq-answer { padding:15px 20px; font-size:1.1rem; line-height:1.6; background: rgba(255,255,255,0.05);}
          .faq-toggle { font-weight:bold; font-size:1.5rem; }

          /* PreFooter */
          .pre-footer { max-width:1200px; margin:60px auto 20px auto; padding:40px 20px; color:#fff; background:rgba(0,0,0,0.15); border-radius:12px; }
          .pre-footer h3 { font-size:1.8rem; margin-bottom:20px; text-align:center; }
          .pre-footer-items { display:grid; grid-template-columns:repeat(auto-fit,minmax(200px,1fr)); gap:10px; text-align:center; }
          .pre-footer-items p { margin:5px 0; font-size:1rem; }

          /* Footer */
          .footer { text-align:center; padding:20px; background:#4a90e2; color:#fff; font-size:1rem; margin-top:auto; }

          @media(max-width:900px) {
            .landing { flex-direction:column-reverse; gap:30px; }
            .left-content { text-align:center; }
            .right-card { min-width:100%; }
            .info-section, .faq-section, .pre-footer { padding:15px; }
            .pre-footer-items { grid-template-columns:1fr; text-align:center; }
          }
        `}</style>
      </div>
    </Router>
  );
}

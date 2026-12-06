import { useEffect, useState } from "react";

const features = [
  {
    icon: "▤",
    title: "Book catalogue",
    description: "Search and explore the books on your campus.",
    color: "mint",
  },
  {
    icon: "⌘",
    title: "Study recommendations",
    description: "Find useful reads for your subjects and modules.",
    color: "blue",
  },
  {
    icon: "▦",
    title: "Reading seat booking",
    description: "Plan ahead and reserve a place to focus.",
    color: "amber",
  },
  {
    icon: "⌗",
    title: "Quick check-in",
    description: "Check in to a reserved seat with a QR code.",
    color: "teal",
  },
  {
    icon: "♧",
    title: "Notifications",
    description: "Keep track of due dates and reservation updates.",
    color: "rose",
  },
  {
    icon: "↗",
    title: "Library insights",
    description: "Help librarians understand circulation and demand.",
    color: "sky",
  },
];

const roles = [
  {
    title: "Student space",
    eyebrow: "For learners",
    description: "A personal place for your library activity.",
    items: ["Browse the catalogue", "Borrowing overview", "Study recommendations", "Seat reservations"],
    color: "student",
  },
  {
    title: "Librarian workspace",
    eyebrow: "For library staff",
    description: "The tools to keep books and circulation in order.",
    items: ["Manage books and copies", "Issue and return books", "Manage members", "View library reports"],
    color: "librarian",
  },
  {
    title: "Administration",
    eyebrow: "For administrators",
    description: "Manage users, roles and system settings.",
    items: ["Manage students and staff", "Set access roles", "System configuration", "Activity overview"],
    color: "admin",
  },
];

function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <svg viewBox="0 0 40 36" fill="none">
        <path d="M4 8.5c5.8-2.2 11.1-1.6 16 2v20c-4.9-3.5-10.2-4.1-16-2v-20Z" />
        <path d="M36 8.5c-5.8-2.2-11.1-1.6-16 2v20c4.9-3.5 10.2-4.1 16-2v-20Z" />
        <path d="M8 13c3-.6 6-.1 9 1.4M8 18c3-.6 6-.1 9 1.4M32 13c-3-.6-6-.1-9 1.4M32 18c-3-.6-6-.1-9 1.4" />
      </svg>
    </span>
  );
}

function LibraryIllustration() {
  return (
    <svg className="library-art" viewBox="0 0 620 440" role="img" aria-label="Illustration of books in a campus library">
      <defs>
        <linearGradient id="shelf" x1="0" x2="1">
          <stop stopColor="#284D62" />
          <stop offset="1" stopColor="#163649" />
        </linearGradient>
        <linearGradient id="bookCover" x1="0" x2="1">
          <stop stopColor="#F0B35B" />
          <stop offset="1" stopColor="#D47C43" />
        </linearGradient>
      </defs>
      <rect x="28" y="34" width="564" height="370" rx="22" fill="#E9F2EF" opacity=".14" />
      <rect x="52" y="62" width="258" height="298" rx="12" fill="#D6E8E4" opacity=".14" />
      <path d="M58 156h246M58 247h246M58 338h246" stroke="#E8C994" strokeWidth="8" opacity=".82" />
      <path d="M75 143V93h24v50m10 0V78h27v65m10 0V104h23v39m12 0V88h31v55m10 0V100h26v43m12 0V78h24v65" stroke="#D3E5E5" strokeWidth="14" strokeLinecap="round" />
      <path d="M74 233v-57h20v57m10 0v-42h27v42m12 0v-65h24v65m11 0v-48h20v48m10 0v-62h31v62m10 0v-47h24v47" stroke="#EAA85D" strokeWidth="14" strokeLinecap="round" />
      <path d="M75 323v-53h25v53m10 0v-42h21v42m12 0v-60h29v60m10 0v-48h25v48m10 0v-59h20v59m11 0v-43h29v43" stroke="#9CC8C4" strokeWidth="14" strokeLinecap="round" />
      <rect x="341" y="74" width="224" height="286" rx="16" fill="url(#shelf)" />
      <rect x="360" y="95" width="184" height="7" rx="4" fill="#C8A56E" />
      <rect x="360" y="178" width="184" height="7" rx="4" fill="#C8A56E" />
      <rect x="360" y="263" width="184" height="7" rx="4" fill="#C8A56E" />
      <path d="M370 151V112h24v39m9 0v-52h25v52m9 0v-38h22v38m9 0v-47h28v47m9 0v-34h23v34m9 0v-53h22v53" stroke="#D5E1DD" strokeWidth="12" strokeLinecap="round" />
      <path d="M370 237v-40h26v40m10 0v-55h22v55m9 0v-40h27v40m10 0v-53h20v53m10 0v-39h25v39m10 0v-54h25v54" stroke="#EAA85D" strokeWidth="12" strokeLinecap="round" />
      <path d="M370 324v-43h24v43m10 0v-54h21v54m9 0v-42h26v42m9 0v-55h25v55m9 0v-42h23v42m10 0v-56h26v56" stroke="#82B9B0" strokeWidth="12" strokeLinecap="round" />
      <ellipse cx="311" cy="374" rx="224" ry="19" fill="#0C2634" opacity=".25" />
      <path d="M148 330h265l30 25H119l29-25Z" fill="#C57443" />
      <path d="M138 302h278l22 24H116l22-24Z" fill="url(#bookCover)" />
      <path d="M149 309h248v4H149z" fill="#F6D7A6" opacity=".8" />
      <path d="M163 274h244l20 24H142l21-24Z" fill="#2C6C78" />
      <path d="M163 281h244v4H163z" fill="#B6D7CE" opacity=".9" />
      <path d="M178 244h220l19 22H159l19-22Z" fill="#F2C776" />
      <path d="M178 250h220v4H178z" fill="#FFF0CF" opacity=".9" />
      <path d="M194 214h198l18 22H176l18-22Z" fill="#396C9A" />
      <path d="M194 220h198v4H194z" fill="#BCD5E6" opacity=".9" />
      <path d="M183 330v27m235-27v27" stroke="#975435" strokeWidth="9" strokeLinecap="round" />
    </svg>
  );
}

function BookCard({ book, index }) {
  return (
    <article className={`book-card book-card-${index % 4}`}>
      <div className="book-cover" aria-hidden="true">
        <span className="cover-emblem">✳</span>
        <span className="cover-lines" />
      </div>
      <div className="book-info">
        <span className="book-subject">{book.subject}</span>
        <h3>{book.title}</h3>
        <p>{book.author}</p>
        <div className="book-availability">
          <span className={book.availableCopies > 0 ? "availability-dot" : "availability-dot unavailable"} />
          {book.availableCopies} of {book.totalCopies} available
        </div>
      </div>
    </article>
  );
}

function App() {
  const [books, setBooks] = useState([]);
  const [catalogueState, setCatalogueState] = useState("loading");

  useEffect(() => {
    let active = true;

    fetch("/api/books")
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Catalogue request failed (${response.status}).`);
        }
        return response.json();
      })
      .then((catalogue) => {
        if (active) {
          setBooks(catalogue);
          setCatalogueState("ready");
        }
      })
      .catch(() => {
        if (active) {
          setCatalogueState("error");
        }
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Campus Library home">
          <BrandMark />
          <span className="brand-copy">
            <strong>Campus Library</strong>
            <small>and Book Circulation System</small>
          </span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a className="active" href="#home">Home</a>
          <a href="#catalogue">Books</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="header-cta" href="#catalogue">Explore books <span aria-hidden="true">↗</span></a>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-line" /> YOUR CAMPUS, YOUR LIBRARY</div>
            <h1>Make room for<br /><em>your next</em> big idea.</h1>
            <p>Find the books you need, stay on top of your borrowing, and make your campus library work for you.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#catalogue">Explore the catalogue <span aria-hidden="true">→</span></a>
              <a className="text-link" href="#about">Discover the project <span aria-hidden="true">↓</span></a>
            </div>
            <div className="hero-note"><span className="note-star">✳</span> A calmer way to find your next read.</div>
          </div>
          <div className="hero-visual">
            <div className="visual-orbit orbit-one" />
            <div className="visual-orbit orbit-two" />
            <div className="visual-note"><span>OPEN A BOOK.</span><strong>Open a world.</strong><i>— A little library wisdom</i></div>
            <LibraryIllustration />
            <div className="visual-caption"><span className="caption-dot" /> A little more discovery, every day.</div>
          </div>
          <span className="hero-index">01 <i /> 03</span>
        </section>

        <section className="feature-strip" aria-label="Planned library features">
          {features.map((feature, index) => (
            <article className="feature" key={feature.title}>
              <span className={`feature-icon ${feature.color}`} aria-hidden="true">{feature.icon}</span>
              <div>
                <h2>{feature.title}</h2>
                <p>{feature.description}</p>
              </div>
              {index < features.length - 1 && <span className="feature-divider" aria-hidden="true" />}
            </article>
          ))}
        </section>

        <section className="catalogue-section section-wrap" id="catalogue">
          <div className="section-heading">
            <div>
              <span className="eyebrow eyebrow-dark">A GOOD PLACE TO START</span>
              <h2>Find your next <em>favourite.</em></h2>
              <p>A peek at the catalogue. The shelves are just getting started.</p>
            </div>
            <span className="catalogue-count">{catalogueState === "ready" ? `${books.length} PICKS` : "THE COLLECTION"}</span>
          </div>
          {catalogueState === "loading" && <p className="catalogue-message" role="status">Opening the catalogue…</p>}
          {catalogueState === "error" && (
            <p className="catalogue-message error-message" role="alert">
              The catalogue could not be reached. Start the Spring Boot backend and refresh this page.
            </p>
          )}
          {catalogueState === "ready" && books.length === 0 && (
            <p className="catalogue-message">No books have been added to the catalogue yet.</p>
          )}
          {catalogueState === "ready" && books.length > 0 && (
            <div className="book-grid">
              {books.map((book, index) => <BookCard key={book.id} book={book} index={index} />)}
            </div>
          )}
        </section>

        <section className="about-section" id="about">
          <div className="about-intro">
            <span className="eyebrow eyebrow-dark">BUILT FOR CAMPUS LIFE</span>
            <h2>More than shelves.<br /><em>A place to begin.</em></h2>
            <p>We’re shaping a simpler way to discover books and connect the everyday services of a campus library—all in one welcoming place.</p>
            <a className="text-link dark-link" href="#roles">See what’s taking shape <span aria-hidden="true">↓</span></a>
          </div>
          <div className="about-stats">
            <div className="stat-card stat-large">
              <span className="stat-number">01<span>.</span></span>
              <strong>One library,<br />many possibilities.</strong>
              <span className="stat-caption">A campus project, built one useful feature at a time.</span>
              <div className="stat-decoration" aria-hidden="true">✳</div>
            </div>
            <div className="stat-card stat-small">
              <span className="stat-icon">↗</span>
              <strong>Made for every<br />screen size.</strong>
              <span className="stat-caption">Phone, tablet, laptop or desktop.</span>
            </div>
          </div>
        </section>

        <section className="roles-section section-wrap" id="roles">
          <div className="section-heading roles-heading">
            <div>
              <span className="eyebrow eyebrow-dark">ROOM FOR EVERY ROLE</span>
              <h2>Different days.<br /><em>One shared library.</em></h2>
            </div>
            <p>These are the spaces we plan to build together. We’ll shape each one around your stories and requirements.</p>
          </div>
          <div className="role-grid">
            {roles.map((role, index) => (
              <article className={`role-card ${role.color}`} key={role.title}>
                <div className="role-topline"><span>{role.eyebrow}</span><span className="role-number">0{index + 1}</span></div>
                <h3>{role.title}</h3>
                <p>{role.description}</p>
                <ul>
                  {role.items.map((item) => <li key={item}><span aria-hidden="true">↗</span>{item}</li>)}
                </ul>
                <span className="coming-soon">PLANNED MODULE</span>
              </article>
            ))}
          </div>
        </section>

        <section className="contact-banner" id="contact">
          <div className="contact-mark" aria-hidden="true">✳</div>
          <div>
            <span className="eyebrow">LET’S BUILD IT RIGHT</span>
            <h2>One feature at a time.</h2>
            <p>Share the next user story, design, or test case. We’ll work through it together.</p>
          </div>
          <a className="button button-light" href="#catalogue">Browse the catalogue <span aria-hidden="true">↗</span></a>
        </section>
      </main>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#home">
          <BrandMark />
          <span className="brand-copy">
            <strong>Campus Library</strong>
            <small>and Book Circulation System</small>
          </span>
        </a>
        <p>A student project for a more connected campus library.</p>
        <span className="footer-year">BIET · 2026–27</span>
      </footer>
    </>
  );
}

export default App;

import Link from "next/link";
import NewsList from "@/components/NewsList";
import NoteList from "@/components/NoteList";

const github = "https://github.com/qishan-chen";
const email = "chenqsh26@mail2.sysu.edu.cn";

export default function Home() {
  return (
    <>
      <section className="introduction" id="hero" aria-labelledby="name">
        <div className="biography">
          <p className="eyebrow">Mathematics undergraduate · Sun Yat-Sen University</p>
          <h1 id="name">Qishan Chen</h1>
          <p className="lead">
            My current interests lie in computational complexity, including{" "}
            <span className="term">meta-complexity</span>, <span className="term">average-case</span> complexity, and proof complexity.
          </p>
          <p>
            I’m a junior studying mathematics at Sun Yat-Sen University, where
            I’m advised by <a href="https://hupple.github.io/" target="_blank" rel="noopener noreferrer">Ping Hu</a>.
            I’m also a research intern at Nanjing University under the supervision
            of <a href="https://liumingmou.github.io/" target="_blank" rel="noopener noreferrer">Mingmou Liu</a>.
            I’m currently studying <span className="term">meta-complexity</span> with{" "}
            <a href="https://hanlin-ren.github.io/" target="_blank" rel="noopener noreferrer">Hanlin Ren</a>.
          </p>
          <p>
            I work on problems in succinct data structures. My broader
            interests include streaming algorithms, graph algorithms, and
            applications of additive combinatorics in theoretical computer science.
          </p>
          <div className="inline-links">
            <a href="/cv.pdf" target="_blank" rel="noopener noreferrer" aria-label="View CV (PDF)">CV</a>
            <a href={github} target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href={"mailto:" + email}>Email</a>
          </div>
        </div>
      </section>

      <section className="chapter" id="notes" aria-labelledby="notes-heading">
        <div className="section-heading">
          <div>
            <p className="kicker">Latest</p>
            <h2 id="notes-heading">Study notes</h2>
          </div>
          <Link href="/notes" className="more">Browse all notes →</Link>
        </div>
        <NoteList limit={2} />
      </section>

      <section className="chapter" id="news" aria-labelledby="news-heading">
        <div className="section-heading">
          <h2 id="news-heading">News</h2>
          <Link href="/news" className="more">View all news →</Link>
        </div>
        <NewsList limit={2} />
      </section>

      <section className="chapter" id="about" aria-labelledby="about-heading">
        <div className="section-heading">
          <h2 id="about-heading">Background</h2>
        </div>
        <dl className="entry-list record">
          <div className="entry">
            <dt className="entry-meta">Since Jan 2026</dt>
            <dd>Research internship, Nanjing University</dd>
          </div>
          <div className="entry">
            <dt className="entry-meta">2024 – 2028</dt>
            <dd>B.S. in Mathematics, Sun Yat-Sen University <span className="aside">(expected 2028)</span></dd>
          </div>
        </dl>
        <div className="entry research">
          <h3>Other interests</h3>
          <p>
            I’ve studied sketching algorithms and discrepancy theory. I’m
            interested in the intersection of theoretical computer science and
            artificial intelligence, especially AI for TCS. If you have ideas or
            advice, I’d be glad to <a href="#contact">hear from you</a>.
          </p>
        </div>
      </section>

      <div className="chapter short-sections">
        <section id="publications">
          <h2>Publications</h2>
          <p>No publications yet. I’m currently working on research projects.</p>
        </section>
        <section id="talks">
          <h2>Talks</h2>
          <p>I’ll share selected lecture notes, slides, and recordings from seminars and course presentations here.</p>
        </section>
      </div>

      <div className="chapter short-sections">
        <section id="cv">
          <h2>Curriculum vitae</h2>
          <a href="/cv.pdf" download>Download CV (PDF) <span className="download-mark" aria-hidden="true">↓</span></a>
        </section>
        <section id="contact">
          <h2>Contact</h2>
          <address>
            <a href={"mailto:" + email}>{email}</a>
            <a href="mailto:chenq9242@gmail.com">chenq9242@gmail.com</a>
          </address>
          <div className="inline-links">
            <a href={github} target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href="https://scholar.google.com" target="_blank" rel="noopener noreferrer">Google Scholar</a>
          </div>
        </section>
      </div>
    </>
  );
}

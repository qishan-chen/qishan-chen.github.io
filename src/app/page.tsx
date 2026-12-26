import Image from "next/image";
import Link from "next/link";
import NewsList from "@/components/NewsList";
import NoteList from "@/components/NoteList";
import { optionalSections } from "@/data/sections";

const github = "https://github.com/qishan-chen";
const email = "chenqsh26@mail2.sysu.edu.cn";

export default function Home() {
  return (
    <>
      <section className="introduction" id="hero" aria-labelledby="name">
        <div className="profile-heading">
          <p className="eyebrow">Mathematics undergraduate <span>Sun Yat-Sen University</span></p>
          <h1 id="name">Qishan Chen</h1>
        </div>
        <Image
          className="portrait"
          src="/qishan-chen.webp"
          alt="Qishan Chen"
          width={1138}
          height={1382}
          priority
        />
        <div className="biography">
          <p className="lead">
            My current focus in computational complexity is{" "}
            <span className="term">meta-complexity</span> and its connections to{" "}
            <span className="term">average-case</span> complexity and proof complexity.
          </p>
          <p>
            How can <span className="term">meta-complexity</span> bridge{" "}
            <span className="term">worst-case</span> and{" "}
            <span className="term">average-case</span> hardness? I’m drawn to the
            “Holy Grail” of cryptography — does <span className="term">NP ⊈ BPP</span> imply
            that <span className="term">one-way</span> functions exist?
          </p>
          <p>
            Beyond complexity theory, I’m also interested in AI safety and AI alignment.
          </p>
          <dl className="affiliations">
            <div>
              <dt>Junior in mathematics at Sun Yat-Sen University</dt>
              <dd>Advised by <a href="https://hupple.github.io/" target="_blank" rel="noopener noreferrer">Ping Hu</a></dd>
            </div>
            <div>
              <dt>Research intern at Nanjing University</dt>
              <dd>Supervised by <a href="https://liumingmou.github.io/" target="_blank" rel="noopener noreferrer">Mingmou Liu</a></dd>
            </div>
            <div>
              <dt>Currently studying <span className="term">meta-complexity</span></dt>
              <dd>With <a href="https://hanlin-ren.github.io/" target="_blank" rel="noopener noreferrer">Hanlin Ren</a></dd>
            </div>
          </dl>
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
      </section>

      {optionalSections.length > 0 && (
        <div className="chapter short-sections">
          {optionalSections.map(({ id, title, description }) => (
            <section key={id} id={id}>
              <h2>{title}</h2>
              <p>{description}</p>
            </section>
          ))}
        </div>
      )}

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

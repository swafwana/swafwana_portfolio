import { useEffect, useRef, useState } from "react";
import { profile, projects, skills, education, certs } from "./data";

/* ---------- helpers ---------- */
const ago = (iso) => {
  const d = (Date.now() - new Date(iso)) / 864e5;
  if (d < 1) return "today";
  if (d < 2) return "yesterday";
  if (d < 30) return `${Math.floor(d)} days ago`;
  if (d < 365) return `${Math.floor(d / 30)} months ago`;
  return `${Math.floor(d / 365)} years ago`;
};

/* typing effect that cycles through a list of phrases */
function useTyping(words) {
  const [text, setText] = useState("");
  useEffect(() => {
    let w = 0, i = 0, deleting = false, t;
    const tick = () => {
      const word = words[w];
      i += deleting ? -1 : 1;
      setText(word.slice(0, i));
      let delay = deleting ? 35 : 70;
      if (!deleting && i === word.length) { deleting = true; delay = 1600; }
      else if (deleting && i === 0) { deleting = false; w = (w + 1) % words.length; delay = 350; }
      t = setTimeout(tick, delay);
    };
    t = setTimeout(tick, 500);
    return () => clearTimeout(t);
  }, [words]);
  return text;
}

/* fade-and-rise when scrolled into view */
function Reveal({ children, className = "" }) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setSeen(true), io.disconnect()), { threshold: 0.12 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${seen ? "in" : ""} ${className}`}>{children}</div>;
}

/* live data from the public GitHub API */
function useGithub(user) {
  const [repos, setRepos] = useState(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    fetch(`https://api.github.com/users/${user}/repos?per_page=100&sort=pushed`)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then(setRepos)
      .catch(() => setFailed(true));
  }, [user]);
  return { repos, failed };
}

/* ---------- components ---------- */
function Project({ p, info }) {
  return (
    <Reveal>
      <details className="project">
        <summary>
          <span className="title">{p.name}</span>
          <span className="stack">{p.stack}</span>
        </summary>
        <div className="body">
          <p>{p.about}</p>
          <ul>{p.points.map((x) => <li key={x}>{x}</li>)}</ul>
          <ul className="chips">{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>
          <div className="links">
            {p.demo && <a href={p.demo}>Live demo</a>}
            <a href={`https://github.com/${profile.github}/${p.repo}`}>Source on GitHub</a>
            {info && <span className="muted">Updated {ago(info.pushed_at)}</span>}
          </div>
        </div>
      </details>
    </Reveal>
  );
}

export default function App() {
  const role = useTyping(profile.roles);
  const { repos, failed } = useGithub(profile.github);
  const [theme, setTheme] = useState(
    () => (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")
  );

  useEffect(() => { document.documentElement.dataset.theme = theme; }, [theme]);

  /* cursor glow */
  useEffect(() => {
    const move = (e) => {
      document.documentElement.style.setProperty("--mx", e.clientX + "px");
      document.documentElement.style.setProperty("--my", e.clientY + "px");
    };
    addEventListener("pointermove", move);
    return () => removeEventListener("pointermove", move);
  }, []);

  const byName = Object.fromEntries((repos || []).map((r) => [r.name, r]));
  const latest = repos && repos[0];

  return (
    <>
      <div className="glow" aria-hidden="true" />
      <button className="theme" onClick={() => setTheme(theme === "dark" ? "light" : "dark")} aria-label="Toggle light and dark theme">
        {theme === "dark" ? "☀" : "☾"}
      </button>

      <main>
        <header>
          <h1>{profile.name}</h1>
          <p className="role">I build <span className="typed">{role}</span><span className="caret" aria-hidden="true" /></p>
          <p className="intro">{profile.summary}</p>
          <ul className="contact">
            <li><a href={`https://github.com/${profile.github}`}>GitHub</a></li>
            <li><a href={profile.linkedin}>LinkedIn</a></li>
            <li><a href={`mailto:${profile.email}`}>{profile.email}</a></li>
          </ul>
          <p className="live" aria-live="polite">
            <span className={`dot ${repos ? "on" : ""}`} />
            {repos && latest
              ? `Live from GitHub: ${repos.length} public repos, last push to ${latest.name} ${ago(latest.pushed_at)}`
              : failed ? "GitHub activity is unavailable right now" : "Loading live GitHub activity…"}
          </p>
        </header>

        <h2>Projects</h2>
        {projects.map((p) => <Project key={p.repo} p={p} info={byName[p.repo]} />)}

        <Reveal>
          <h2>Skills</h2>
          <dl>{skills.map(([k, v]) => <div key={k} className="pair"><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        </Reveal>

        <Reveal>
          <h2>Education</h2>
          {education.map(([a, b]) => <div className="row" key={a}><b>{a}</b><span>{b}</span></div>)}
        </Reveal>

        <Reveal>
          <h2>Certifications</h2>
          {certs.map(([a, b]) => <div className="row" key={a}><b>{a}</b><span>{b}</span></div>)}
        </Reveal>

    <footer>Have an internship opportunity? Email <a href={`mailto:${profile.email}`}>{profile.email}</a> or message me on <a href={profile.linkedin}>LinkedIn</a>.</footer>      </main>
    </>
  );
}

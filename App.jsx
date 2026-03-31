import React from "react";

const projects = [
  {
    title: "GenLayer AI Meme Judge",
    desc: "An AI-powered dApp that evaluates memes and stores scores on-chain using real-world reasoning.",
    link: "https://genlayer-meme-judge.vercel.app/"
  },
  {
    title: "Fhenix Private Domain",
    desc: "A privacy-first domain registration system built using encrypted smart contracts.",
    link: "https://fhenix-domain-d-apps.vercel.app/"
  },
  {
    title: "Fermah ZK File Storage",
    desc: "A zero-knowledge based file storage system for secure and verifiable data handling.",
    link: "https://fermah-zk-fs.vercel.app/"
  }
];

export default function App() {
  return (
    <div style={styles.page}>
      <div style={styles.hero}>
        <h1 style={styles.title}>Web3 Developer Portfolio 🚀</h1>
        <p style={styles.subtitle}>
          I build AI-powered and privacy-focused decentralized applications using modern blockchain technologies.
        </p>
      </div>

      <div style={styles.grid}>
        {projects.map((p, i) => (
          <div key={i} style={styles.card}>
            <h2>{p.title}</h2>
            <p style={{ color: "#aaa" }}>{p.desc}</p>
            <button style={styles.button} onClick={() => window.open(p.link)}>
              View Live dApp
            </button>
          </div>
        ))}
      </div>

      <div style={styles.footer}>
        <p>Built by Mobin</p>
        <a href="https://x.com/yourusername" target="_blank" style={{ color: "#888" }}>
          Follow on X
        </a>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(to bottom right, black, #111)",
    color: "white",
    padding: "20px",
    fontFamily: "Arial"
  },
  hero: {
    textAlign: "center",
    marginTop: "50px"
  },
  title: {
    fontSize: "40px"
  },
  subtitle: {
    color: "#aaa",
    marginTop: "10px"
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "20px",
    marginTop: "50px"
  },
  card: {
    background: "#111",
    padding: "20px",
    borderRadius: "15px",
    border: "1px solid #222"
  },
  button: {
    marginTop: "15px",
    padding: "10px",
    width: "100%",
    background: "#333",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer"
  },
  footer: {
    textAlign: "center",
    marginTop: "60px",
    borderTop: "1px solid #222",
    paddingTop: "20px",
    color: "#888"
  }
};
export default function Projects() {
  return (
    <section id="projects">
      <h2 className="section-title">Featured Projects</h2>
      <div className="projects-grid">
        <div className="project-card">
          <div className="project-header">
            <h3>High-Performance RAG System</h3>
            <p className="subtitle">Full stack Agentic AI application, top 8 of 43,000</p>
          </div>
          <div className="project-body">
            <p>Engineered a novel RAG pipeline achieving sub-20s indexing &amp; generation on 1000+ page docs with LLM-assisted query refinement, hybrid BM25+FAISS retrieval, GPU-accelerated reranking, and multi-layer caching; benchmarked competitive to LongRAG/MacRAG</p>
            <div className="tech-tags">
              <span className="tech-tag">Python</span>
              <span className="tech-tag">FastAPI</span>
              <span className="tech-tag">GPT-4.1-nano</span>
              <span className="tech-tag">FAISS</span>
              <span className="tech-tag">PyTorch</span>
            </div>
            <a href="https://github.com/Shaesh-Kuiper/HackRX_Rochinante" target="_blank" rel="noopener noreferrer" className="project-link">
              <i className="fab fa-github"></i> View on GitHub
            </a>
            <p className="project-date">Bajaj Finserv • Jul 2025</p>
          </div>
        </div>

        <div className="project-card">
          <div className="project-header">
            <h3>Hackathon Management Platform</h3>
            <p className="subtitle">Full-Stack Web App for VisAIon Hacks</p>
          </div>
          <div className="project-body">
            <p>Built a hackathon system with team management, multi-round scoring, and secure dashboards using Next.js, React, TypeScript, Node.js; deployed on Vercel(frontend) &amp; Railway(backend) with a self-hosted PostgreSQL database</p>
            <div className="tech-tags">
              <span className="tech-tag">Next.js</span>
              <span className="tech-tag">React</span>
              <span className="tech-tag">TypeScript</span>
              <span className="tech-tag">Node.js</span>
              <span className="tech-tag">PostgreSQL</span>
              <span className="tech-tag">Prisma ORM</span>
            </div>
            <a href="https://visaion.vercel.app" target="_blank" rel="noopener noreferrer" className="project-link">
              <i className="fas fa-external-link-alt"></i> View Live Demo
            </a>
            <p className="project-date">Aug 2025</p>
          </div>
        </div>

        <div className="project-card">
          <div className="project-header">
            <h3>JavaCNN – Pure Java CNN</h3>
            <p className="subtitle">Built from scratch for FashionMNIST</p>
          </div>
          <div className="project-body">
            <p>Implemented a pure Java Convolutional Neural Network from scratch for FashionMNIST; built custom layers, manual backpropagation, and multithreaded training without external libraries. Achieved 95%+ accuracy</p>
            <div className="tech-tags">
              <span className="tech-tag">Java</span>
            </div>
            <a href="https://github.com/Shaesh-Kuiper/JavaCNN-FromScratch" target="_blank" rel="noopener noreferrer" className="project-link">
              <i className="fab fa-github"></i> View on GitHub
            </a>
            <p className="project-date">Jun 2025</p>
          </div>
        </div>
      </div>
    </section>
  );
}

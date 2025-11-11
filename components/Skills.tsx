export default function Skills() {
  return (
    <section id="skills">
      <h2 className="section-title">Skills &amp; Technologies</h2>
      <div className="skills-container">
        <div className="skill-category">
          <h3><i className="fas fa-code"></i> Languages</h3>
          <div className="skill-tags">
            <span className="skill-tag">C/C++</span>
            <span className="skill-tag">Java</span>
            <span className="skill-tag">JavaScript</span>
            <span className="skill-tag">Python</span>
          </div>
        </div>
        <div className="skill-category">
          <h3><i className="fas fa-brain"></i> Machine Learning</h3>
          <div className="skill-tags">
            <span className="skill-tag">TensorFlow</span>
            <span className="skill-tag">PyTorch</span>
            <span className="skill-tag">Scikit-Learn</span>
            <span className="skill-tag">FAISS</span>
            <span className="skill-tag">Pinecone</span>
            <span className="skill-tag">ChromaDB</span>
            <span className="skill-tag">Langchain</span>
            <span className="skill-tag">LangGraph</span>
            <span className="skill-tag">Hugging Face</span>
          </div>
        </div>
        <div className="skill-category">
          <h3><i className="fas fa-microchip"></i> Embedded Systems</h3>
          <div className="skill-tags">
            <span className="skill-tag">Espressif IoT Development Framework</span>
            <span className="skill-tag">Arduino IDE</span>
            <span className="skill-tag">nRF Connect SDK (NCS)</span>
            <span className="skill-tag">nRF5 SDK</span>
          </div>
        </div>
        <div className="skill-category">
          <h3><i className="fas fa-layer-group"></i> Full Stack &amp; Database</h3>
          <div className="skill-tags">
            <span className="skill-tag">HTML</span>
            <span className="skill-tag">CSS</span>
            <span className="skill-tag">React.js</span>
            <span className="skill-tag">Django</span>
            <span className="skill-tag">Node.js</span>
            <span className="skill-tag">Express.js</span>
            <span className="skill-tag">FastAPI</span>
            <span className="skill-tag">MongoDB</span>
            <span className="skill-tag">SQL</span>
            <span className="skill-tag">PostgreSQL</span>
            <span className="skill-tag">Firebase</span>
          </div>
        </div>
        <div className="skill-category">
          <h3><i className="fas fa-cloud"></i> DevOps &amp; Cloud</h3>
          <div className="skill-tags">
            <span className="skill-tag">AWS</span>
            <span className="skill-tag">Azure</span>
            <span className="skill-tag">Docker</span>
            <span className="skill-tag">Kubernetes</span>
            <span className="skill-tag">Git</span>
            <span className="skill-tag">Nginx</span>
            <span className="skill-tag">CI/CD pipelines</span>
          </div>
        </div>
      </div>
    </section>
  );
}

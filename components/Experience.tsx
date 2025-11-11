export default function Experience() {
  return (
    <section id="experience">
      <h2 className="section-title">Work Experience</h2>
      <div className="experience-card">
        <div className="experience-header">
          <div>
            <h3>Machine Learning Research Intern</h3>
            <p className="company">SRM Group - Chennai</p>
          </div>
          <span className="duration">Nov&apos;24 – Mar&apos;25</span>
        </div>
        <p className="project-title">Project: Tumor Detection in MRI Image</p>
        <p>Developed a Python pipeline for preprocessing and augmenting medical imaging data (Kaggle, BraTS, UPenn, SMU). Built CNN and YOLO models with CBAM attention and Inner-GIoU loss, achieving over 99% detection accuracy. Explored radiomics and hyperpolarized carbon‑13 MRI for improved tumor detection and treatment monitoring.</p>
      </div>
    </section>
  );
}

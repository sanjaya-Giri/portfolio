import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Full-Stack Intern</h4>
                <h5>Techgeering Solutions Pvt. Ltd., Bhubaneswar</h5>
              </div>
              <h3>Oct 2025 – Mar 2026</h3>
            </div>
            <p>
              Engineered SEO-optimized, production-grade applications using
              Next.js, TypeScript, and modern web technologies. Designed scalable
              admin dashboards and delivered client-facing features for
              international projects with strong performance and usability.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>AI/ML Intern</h4>
                <h5>CTTC, Bhubaneswar</h5>
              </div>
              <h3>1 Month</h3>
            </div>
            <p>
              Assisted in AI/ML prototypes, data preprocessing, model evaluation,
              and prompt engineering workflows. Collaborated on scripting, API
              integration, testing, and documentation for AI application
              development.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.Tech in Computer Science</h4>
                <h5>GIFT Autonomous, Bhubaneswar</h5>
              </div>
              <h3>2022 – 2026</h3>
            </div>
            <p>
              Graduating with a CGPA of 8.0/10, focused on software engineering,
              AI, and full-stack product development through practical project
              work and modern engineering practices.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;

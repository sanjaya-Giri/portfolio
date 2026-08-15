import "./styles/About.css";

const About = () => {
  return (
    <div className="about-section" id="about">
      <div className="about-me">
        <h3 className="title">About Me</h3>
        <p className="para">
          Full Stack AI Engineer with hands-on experience architecting and
          deploying LLM-powered applications and multi-agent systems using
          LangChain, LangGraph, RAG, and vector databases. I build scalable
          microservices with Node.js, React.js, and TypeScript, and deploy them
          on AWS with Docker and GitHub Actions CI/CD pipelines. My work spans
          prompt engineering, semantic search, agent orchestration, and
          production-grade full-stack development.
        </p>
      </div>
    </div>
  );
};

export default About;

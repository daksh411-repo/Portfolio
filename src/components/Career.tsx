import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          Education <span>&</span>
          <br /> Journey
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.Tech in Computer Science and Business Systems</h4>
                <h5>Pandit Deendayal Energy University (PDEU)</h5>
              </div>
              <h3>2024–2028</h3>
            </div>
            <p>
              Currently pursuing my undergraduate degree, focusing on software development, data analytics, and machine learning. (CGPA: 8.36)
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Problem Solving & DSA</h4>
                <h5>Coding Achievements</h5>
              </div>
              <h3>Ongoing</h3>
            </div>
            <p>
              Strong foundation in Data Structures and Algorithms including Arrays, Linked Lists, Stacks, Vectors, Strings, Hashmaps, and Trees. Solved 125+ problems on LeetCode.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>CBSE Class XII</h4>
                <h5>Percentage: 78%</h5>
              </div>
              <h3>2024</h3>
            </div>
            <p>
              Completed higher secondary education, focusing on science and foundational engineering subjects.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>CBSE Class X</h4>
                <h5>Percentage: 84.6%</h5>
              </div>
              <h3>2022</h3>
            </div>
            <p>
              Completed secondary education with a strong academic foundation.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;

import { Link } from "react-router-dom";

const Home = () => {
  return (
    <>
      <section className="hero" id="home">
        <h1>Exchange Skills, Build Connections</h1>
        <p>
          Empowering people to share their knowledge and learn from others in
          the community.
        </p>
      </section>

      <section id="about">
        <div>
          <h2>About our Platform</h2>
          <p>
            The Community Skill Exchange Platform is a space where individuals
            can connect with others to teach and learn various skills. Whether
            it's coding, public speaking, cooking, or any other skill - everyone
            has something valuable to offer!
          </p>
        </div>
      </section>

      <section id="features">
        <h2 className="section-title">Key Features</h2>

        <div className="features">
          <div className="feature">
            <h3>Connect with People</h3>
            <p>
              Find members who share similar interests and skills you want to
              learn or teach.
            </p>
          </div>

          <div className="feature">
            <h3>Teach & Learn</h3>
            <p>
              Offer your skills or learn from others through workshops, 1-on-1
              sessions, or online tutorials.
            </p>
          </div>

          <div className="feature">
            <h3>Community Chat</h3>
            <p>
              Engage in meaningful conversations and collaborate on skill-based
              projects with other members.
            </p>
          </div>
        </div>
      </section>

      <section id="join">
        <div className="center">
          <h2>Join our Community</h2>
          <p>
            Start sharing your skills today and unlock endless learning
            opportunities!
          </p>
          <Link to="/register" className="btn-primary cta-btn">
            Get Started
          </Link>
        </div>
      </section>

      <section id="contact">
        <div className="center">
          <h2>Contact Us</h2>
          <p>
            Email :
            <a href="mailto:support@communityskillexchange.com">
              support@communityskillexchange.com
            </a>
          </p>
          <p>
            Phone : <a href="tel:+91 9384759481">+91 93847 59481</a>
          </p>
        </div>
      </section>
    </>
  );
};

export default Home;

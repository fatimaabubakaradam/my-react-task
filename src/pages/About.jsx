
import './About.css'

function About() {
  return (
    <div>

      {/* FIRST SECTION */}
      <section className="about">

        <h1>About Me</h1>

        <p>
          My name is Fatima. I am learning web development
          .
        </p>

      </section>


      {/* SECOND SECTION */}
      <section className="skills">

        <h2>My Skills</h2>

        <p>HTML, CSS, JavaScript and React.</p>

      </section>


      {/* THIRD SECTION */}
      <section className="education">

        <h2>My Education</h2>

        <p>
          I enjoy learning new technologies and improving
          my knowledge of web development.
        </p>

      </section>


      {/* FOURTH SECTION */}
      <section className="mission">

        <h2>My Mission</h2>

        <p>
          My mission is to become a professional developer
          and use technology to solve real-world problems.
        </p>

      </section>

    </div>
  )
}

export default About

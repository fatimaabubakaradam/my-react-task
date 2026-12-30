
import './Home.css'

function Home() {
    return (
        <div>
            {/* Section 1 */}
            <section className="welcome">
                <h1>Welcome to My Website</h1>
                <p>Hello! Welcome to my first React application.</p>
                <button>Learn More</button>
            </section>

            {/* Section 2 */}
            <section className="interests">
                <h2>My Interests</h2>
                <p>I love technology, coding and learning new things.</p>
            </section>

            {/* Section 3 */}
            <section className="goals">
                <h2>My Goals</h2>
                <p>My goal is to become a professional web developer.</p>
            </section>

            {/* Section 4 */}
            <section className="contact">
                <h2>Get in Touch</h2>
                <p>Thank you for visiting my website.</p>
                <button>Contact Me</button>
            </section>
        </div>
    )
}

export default Home

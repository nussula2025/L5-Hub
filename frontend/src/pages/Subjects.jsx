
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SubjectCard from '../components/SubjectCard';
import './Subjects.css';

const subjects = [
  {
    id: 1,
    code: 'SOD-01',
    title: 'Database Design and Development',
    description: 'Learn database design, SQL, normalization and database management.',
    icon: '🗄️',
    topics: 12,
    slug: 'database-design'
  },
  {
    id: 2,
    code: 'SOD-02',
    title: 'Web Development',
    description: 'Study HTML, CSS, JavaScript and modern web development.',
    icon: '🌐',
    topics: 15,
    slug: 'web-development'
  },
  {
    id: 3,
    code: 'SOD-03',
    title: 'Programming',
    description: 'Develop programming skills, algorithms and problem-solving techniques.',
    icon: '💻',
    topics: 10,
    slug: 'programming'
  },
  {
    id: 4,
    code: 'SOD-04',
    title: 'Computer Networking',
    description: 'Explore network devices, protocols and network configuration.',
    icon: '🌍',
    topics: 9,
    slug: 'computer-networking'
  },
  {
    id: 5,
    code: 'SOD-05',
    title: 'Software Engineering',
    description: 'Understand software development processes, testing and project management.',
    icon: '⚙️',
    topics: 8,
    slug: 'software-engineering'
  },
  {
    id: 6,
    code: 'SOD-06',
    title: 'Computer Systems',
    description: 'Learn computer architecture, operating systems and hardware fundamentals.',
    icon: '🖥️',
    topics: 7,
    slug: 'computer-systems'
  }
];

function Subjects() {
  return (
    <>
      <Navbar />

      <main className="subjects-page">
        <section className="subjects-header">
          <span className="section-label">
            LEARNING RESOURCES
          </span>

          <h1>Explore Your Subjects</h1>

          <p>
            Discover subjects, practise examination questions
            and strengthen your Software Development knowledge.
          </p>
        </section>

        <section className="subjects-content">
          <div className="subjects-toolbar">
            <h2>Available Subjects</h2>
            <span>{subjects.length} Subjects</span>
          </div>

          <div className="subjects-grid">
            {subjects.map((subject) => (
              <SubjectCard
                key={subject.id}
                subject={subject}
              />
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default Subjects;

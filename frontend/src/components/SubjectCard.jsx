
import './SubjectCard.css';

function SubjectCard({ subject }) {
  return (
    <article className="subject-card">
      <div className="subject-icon">
        {subject.icon}
      </div>

      <div className="subject-info">
        <span className="subject-code">
          {subject.code}
        </span>

        <h3>{subject.title}</h3>

        <p>{subject.description}</p>
      </div>

      <div className="subject-card-footer">
        <span>{subject.topics} Topics</span>

        <a href={`/subjects/${subject.slug}`}>
          Explore Subject →
        </a>
      </div>
    </article>
  );
}

export default SubjectCard;

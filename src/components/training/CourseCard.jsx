import { useNavigate } from "react-router-dom";

export default function CourseCard({ title, description, path }) {
  const navigate = useNavigate();

  return (
    <div className="course-card">
      <h3>{title}</h3>
      <p>{description}</p>

      <button onClick={() => navigate(path)}>
        Enroll Now
      </button>
    </div>
  );
}

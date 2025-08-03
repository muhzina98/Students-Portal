import { useSelector } from 'react-redux';
import { useParams, Link } from 'react-router-dom';

export default function StudentDetailPage() {
  const { id } = useParams();
  const student = useSelector((state) =>
    state.students.list.find(s => s.id.toString() === id)
  );

  if (!student) return <p>Student not found.</p>;

  return (
    <div>
      <h2>{student.name}</h2>
      <p>Email: {student.email}</p>
      <p>Phone: {student.phone}</p>
      <Link to="/students">Back to List</Link>
    </div>
  );
}

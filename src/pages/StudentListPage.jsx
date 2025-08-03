import { useDispatch, useSelector } from 'react-redux';
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { fetchStudents, deleteStudent } from '../redux/slices/studentSlice';

export default function StudentListPage() {
  const dispatch = useDispatch();
  const { list, status, error } = useSelector((state) => state.students);

  useEffect(() => {
    if (status === 'idle') dispatch(fetchStudents());
  }, [status, dispatch]);

  if (status === 'loading') return <p className="text-center mt-10">Loading...</p>;
  if (status === 'failed') return <p className="text-center mt-10">Error: {error}</p>;

  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-grow">
        <div className="max-w-3xl mx-auto p-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
            <h2 className="text-3xl font-semibold mb-2 sm:mb-0">Students</h2>
            <Link
              to="/students/new"
              className="text-blue-600 hover:underline"
            >
              Add Student
            </Link>
          </div>

          <ul className="space-y-3">
            {list.map((s) => (
              <li
                key={s.id}
                className="flex flex-col sm:flex-row sm:items-center sm:justify-between bg-gray-50 border rounded p-3"
              >
                <div className="mb-2 sm:mb-0">
                  <span className="font-medium">{s.name}</span> - {s.email}
                </div>
                <div className="flex flex-wrap gap-2 text-sm">
                  <Link to={`/students/${s.id}`} className="text-blue-600 hover:underline">
                    View
                  </Link>
                  <Link to={`/students/${s.id}/edit`} className="text-blue-600 hover:underline">
                    Edit
                  </Link>
                  <button
                    onClick={() => {
                      if (window.confirm('Delete student?')) {
                        dispatch(deleteStudent(s.id));
                      }
                    }}
                    className="px-3 py-1 border rounded hover:bg-red-50"
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </main>

    </div>
  );
}

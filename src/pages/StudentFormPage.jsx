import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { useState } from 'react';
import { addStudent, updateStudent } from '../redux/slices/studentSlice';

export default function StudentFormPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();
  const editing = Boolean(id);
  const existing = useSelector((state) =>
    state.students.list.find(s => s.id.toString() === id)
  );

  const [form, setForm] = useState(
    existing || { name: '', email: '', phone: '' }
  );
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = () => {
    if (!form.name || !form.email || !form.phone) return "All fields required";
    if (!/\S+@\S+\.\S+/.test(form.email)) return "Invalid email";
    return '';
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const err = validate();
    if (err) return setError(err);
    if (editing) {
      dispatch(updateStudent(form));
    } else {
      dispatch(addStudent(form));
    }
    navigate('/students');
  };

  return (
    <div>
      <h2>{editing ? 'Edit' : 'Add'} Student</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <form onSubmit={handleSubmit}>
        <div>
          <input name="name" value={form.name} onChange={handleChange} placeholder="Full Name" />

        </div>
        <div>
          <input name="email" value={form.email} onChange={handleChange} placeholder="Email" />

        </div>
        <div>
          <input name="phone" value={form.phone} onChange={handleChange} placeholder="Phone" />
        </div>
        <div>
          <button type="submit">Save</button>
        </div>     
         </form>
    </div>
  );
}

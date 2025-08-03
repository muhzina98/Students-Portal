import { createSlice, createAsyncThunk, nanoid } from '@reduxjs/toolkit';
import axios from 'axios';

export const fetchStudents = createAsyncThunk('students/fetch', async () => {
  const res = await axios.get('https://jsonplaceholder.typicode.com/users');
 // console.log(res);
  return res.data;
});

const studentSlice = createSlice({
  name: 'students',
  initialState: { list: [], status: 'idle', error: null },
  reducers: {
    addStudent: {
      reducer(state, action) {
        state.list.push(action.payload);
      },
      prepare(student) {
        return { payload: { id: nanoid(), ...student } };
      },
    },
    updateStudent(state, action) {
      const idx = state.list.findIndex(s => s.id === action.payload.id);
      if (idx !== -1) state.list[idx] = action.payload;
    },
    deleteStudent(state, action) {
      state.list = state.list.filter(s => s.id !== action.payload);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchStudents.pending, (state) => { state.status = 'loading'; })
      .addCase(fetchStudents.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.list = action.payload;
      })
      .addCase(fetchStudents.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      });
  }
});

export const { addStudent, updateStudent, deleteStudent } = studentSlice.actions;
export default studentSlice.reducer;

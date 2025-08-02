import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { askQuestionAPI } from '../api/api';

export const askQuestion = createAsyncThunk(
  'course/askQuestion',
  async ({ description, question }, thunkAPI) => {
    try {
      const response = await askQuestionAPI(description, question);
      return response.data.answer;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data?.error || 'Error');
    }
  }
);

const courseSlice = createSlice({
  name: 'course',
  initialState: {
    answer: '',
    loading: false,
    error: '',
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(askQuestion.pending, (state) => {
        state.loading = true;
        state.error = '';
        state.answer = '';
      })
      .addCase(askQuestion.fulfilled, (state, action) => {
        state.loading = false;
        state.answer = action.payload;
      })
      .addCase(askQuestion.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default courseSlice.reducer;

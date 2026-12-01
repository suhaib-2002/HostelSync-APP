import { createSlice, createAsyncThunk, type PayloadAction } from '@reduxjs/toolkit';
import type { TestAnswer, TestQuestion, TestResult } from '@/types';
import { profileApi } from '@/services';
import type { AsyncStatus } from '../status';

interface TestState {
  questions: TestQuestion[];
  answers: TestAnswer[];
  currentIndex: number;
  status: AsyncStatus;
  result: TestResult | null;
}

const initialState: TestState = {
  questions: [],
  answers: [],
  currentIndex: 0,
  status: 'idle',
  result: null,
};

export const fetchTestQuestions = createAsyncThunk<TestQuestion[]>(
  'test/fetchQuestions',
  async () => profileApi.getTestQuestions(),
);

export const submitTest = createAsyncThunk<TestResult, TestAnswer[]>(
  'test/submit',
  async (answers) => profileApi.submitLifestyleTest(answers),
);

const testSlice = createSlice({
  name: 'test',
  initialState,
  reducers: {
    recordAnswer(
      state,
      action: PayloadAction<{ questionId: string; optionIndex: number; secondsTaken: number }>,
    ) {
      const { questionId, optionIndex, secondsTaken } = action.payload;
      const existing = state.answers.find((a) => a.questionId === questionId);
      if (existing) {
        existing.optionIndex = optionIndex;
        existing.secondsTaken = secondsTaken;
      } else {
        state.answers.push({ questionId, optionIndex, secondsTaken });
      }
      if (state.currentIndex < state.questions.length - 1) {
        state.currentIndex += 1;
      }
    },
    nextQuestion(state) {
      if (state.currentIndex < state.questions.length - 1) state.currentIndex += 1;
    },
    prevQuestion(state) {
      if (state.currentIndex > 0) state.currentIndex -= 1;
    },
    resetTest() {
      return initialState;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTestQuestions.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchTestQuestions.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.questions = action.payload;
      })
      .addCase(fetchTestQuestions.rejected, (state) => {
        state.status = 'failed';
      })
      .addCase(submitTest.fulfilled, (state, action) => {
        state.result = action.payload;
      });
  },
});

export const { recordAnswer, nextQuestion, prevQuestion, resetTest } = testSlice.actions;
export default testSlice.reducer;
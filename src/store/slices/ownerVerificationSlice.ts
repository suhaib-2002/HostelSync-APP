import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { VerificationStatus } from '@/types';

interface OwnerVerificationState {
  status: VerificationStatus;
  idCardUrl?: string;
  ownershipProofUrl?: string;
  currentStep: number;
}

const initialState: OwnerVerificationState = {
  status: 'not_submitted',
  currentStep: 0,
};

const ownerVerificationSlice = createSlice({
  name: 'ownerVerification',
  initialState,
  reducers: {
    setStatus(state, action: PayloadAction<VerificationStatus>) {
      state.status = action.payload;
    },
    setIdCard(state, action: PayloadAction<string>) {
      state.idCardUrl = action.payload;
    },
    setOwnershipProof(state, action: PayloadAction<string>) {
      state.ownershipProofUrl = action.payload;
    },
    setStep(state, action: PayloadAction<number>) {
      state.currentStep = action.payload;
    },
  },
});

export const { setStatus, setIdCard, setOwnershipProof, setStep } =
  ownerVerificationSlice.actions;
export default ownerVerificationSlice.reducer;
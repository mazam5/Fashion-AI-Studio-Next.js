import { createSlice } from "@reduxjs/toolkit";

interface PromptState {
  id: string;
  imageUrl: string;
  prompt: string;
  style: string;
  createdAt: string;
}
const initialState = {
  allPrompts: [] as PromptState[],
  selectedPrompt: {} as PromptState,
};

export const promptsSlice = createSlice({
  name: "prompts",
  initialState,
  reducers: {
    addPrompt: (state, action) => {
      state.allPrompts.push(action.payload);
    },
    restorePrompts: (state, action) => {
      state.allPrompts = action.payload;
    },
    setSelectedPrompt: (state, action) => {
      state.selectedPrompt = action.payload;
    },
  },
});

export default promptsSlice.reducer;

export const { addPrompt, restorePrompts, setSelectedPrompt } =
  promptsSlice.actions;

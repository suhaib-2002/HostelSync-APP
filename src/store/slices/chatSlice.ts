import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { Conversation, Message } from '@/types';
import { chatApi } from '@/services';
import type { AsyncStatus } from '../status';

interface ChatState {
  conversations: Conversation[];
  activeId: string | null;
  status: AsyncStatus;
}

const initialState: ChatState = { conversations: [], activeId: null, status: 'idle' };

export const fetchConversations = createAsyncThunk<Conversation[]>(
  'chat/fetchConversations',
  async () => chatApi.getConversations(),
);

export const openConversation = createAsyncThunk<Conversation, string>(
  'chat/openConversation',
  async (id) => {
    const convo = await chatApi.getConversation(id);
    if (!convo) throw new Error('Conversation not found');
    return convo;
  },
);

export const sendChatMessage = createAsyncThunk<
  { conversationId: string; message: Message },
  { conversationId: string; text: string }
>('chat/sendMessage', async ({ conversationId, text }) => {
  const message = await chatApi.sendMessage(conversationId, text);
  return { conversationId, message };
});

const chatSlice = createSlice({
  name: 'chat',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchConversations.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchConversations.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.conversations = action.payload;
      })
      .addCase(fetchConversations.rejected, (state) => {
        state.status = 'failed';
      })
      .addCase(openConversation.fulfilled, (state, action) => {
        state.activeId = action.payload.id;
        const idx = state.conversations.findIndex((c) => c.id === action.payload.id);
        if (idx >= 0) state.conversations[idx] = action.payload;
        else state.conversations.unshift(action.payload);
      })
      .addCase(sendChatMessage.fulfilled, (state, action) => {
        const convo = state.conversations.find((c) => c.id === action.payload.conversationId);
        if (convo) {
          convo.messages.push(action.payload.message);
          convo.lastMessage = action.payload.message.text;
        }
      });
  },
});

export default chatSlice.reducer;
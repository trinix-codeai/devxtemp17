import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

type Conversation = {
  id: string;
  updatedAt: string;
};

type Message = {
  id: string;
  content: string;
  senderId: string;
  receiverId: string;
  createdAt: string;
  read: boolean;
};

type MessagesState = {
  conversations: Conversation[];
  currentMessages: Message[];
  unreadCount: number;
};

const initialState: MessagesState = {
  conversations: [],
  currentMessages: [],
  unreadCount: 0
};

const messagesSlice = createSlice({
  name: "messages",
  initialState,
  reducers: {
    setConversations(state, action: PayloadAction<Conversation[]>) {
      state.conversations = action.payload;
    },
    setCurrentMessages(state, action: PayloadAction<Message[]>) {
      state.currentMessages = action.payload;
    },
    addMessage(state, action: PayloadAction<Message>) {
      state.currentMessages.unshift(action.payload);
    },
    markAsRead(state, action: PayloadAction<string>) {
      state.currentMessages = state.currentMessages.map((message) =>
        message.id === action.payload ? { ...message, read: true } : message
      );
    },
    updateUnreadCount(state, action: PayloadAction<number>) {
      state.unreadCount = action.payload;
    }
  }
});

export const { setConversations, setCurrentMessages, addMessage, markAsRead, updateUnreadCount } =
  messagesSlice.actions;
export const messagesReducer = messagesSlice.reducer;
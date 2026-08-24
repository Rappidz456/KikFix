export interface Chat {
    chat_count: number | string;
}

export interface ChatArray {
    chat: Chat | null;
}

// ------- Types -------
export type Sender = 'customer' | 'handyman';
export type MsgType = 'text' | 'image' | 'location' | 'voice' | 'system';
export type MsgStatus = 'sending' | 'sent' | 'delivered' | 'read';

export interface Message {
  id: string;
  text: string;
  sender: Sender;
  timestamp: string;
  type: MsgType;
  status: MsgStatus;
}

export interface StickerPrompt {
  characterType: string;
  background: string;
  action: string;
  setting: string;
  clothing: string;
  expression: string;
}

export interface SavedSticker {
  id: string;
  base64Image: string;
  prompt: StickerPrompt;
}

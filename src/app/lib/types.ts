export interface WasteItem {
  name: string;
  estimatedVolume: string;
}

export interface WasteLog {
  id: string;
  createdAt: string;
  items: WasteItem[];
}

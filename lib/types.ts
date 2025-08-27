export interface ApiRequestBody {
  imageDataUrl: string;
  prompt: string;
  style: string;
}
export interface ApiResponse {
  id: string;
  imageUrl: string;
  prompt: string;
  style: string;
  createdAt: string;
}

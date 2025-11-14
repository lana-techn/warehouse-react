// Image Upload API response types
export interface ImageUploadData {
  url: string;
  path: string;
  filename: string;
}

export interface ImageUploadResponse {
  data: ImageUploadData;
  message: string;
}

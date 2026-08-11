import api from "./api";

export interface UploadResponse {
  success: boolean;
  message: string;
  data: {
    url: string;
    public_id: string;
  };
}

export const uploadImageApi = async (file: File): Promise<{ url: string; public_id: string }> => {
  const formData = new FormData();
  formData.append("image", file);

  const response = await api.post<UploadResponse>("/upload", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return response.data.data;
};

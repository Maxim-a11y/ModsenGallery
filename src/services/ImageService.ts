import axios from "axios";
import { type Prod } from "../types/prod";

const API_URL = "https://gallery-server-1vyj.onrender.com/images";
export const LIMIT = 9;

interface ApiResponse {
  images: {
    data: Prod[];
    total_count: string;
    total_pages: string;
    limit: string;
  };
}

export interface FetchImagesParams {
  searchQuery: string;
  sortType: string;
  page: number;
}

export interface FetchImagesResponse {
  data: Prod[];
  totalCount: number;
  total_pages: number;
  limit: number;
}

class ImageService {
  static async getAll(params: FetchImagesParams): Promise<FetchImagesResponse> {
    const order = params.sortType === "date" ? "desc" : "";
    const response = await axios.get<ApiResponse>(API_URL, {
      params: {
        name_like: params.searchQuery,
        _sort: params.sortType,
        _order: order,
        _limit: LIMIT,
        _page: params.page,
      },
    });

    const { data, total_count, total_pages, limit } = response.data.images;

    return {
      data,
      totalCount: Number(total_count),
      total_pages: Number(total_pages),
      limit: Number(limit),
    };
  }
}

export default ImageService;

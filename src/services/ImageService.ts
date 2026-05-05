import axios from "axios";
import { type Prod } from "../utils/Prod";

const API_URL = "https://gallery-server-1vyj.onrender.com/images";
const limit = 9;

interface ApiResponse {
  images: {
    data: Prod[];
    total_count: string;
    total_pages: string;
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
  total_pages: string;
}

class ImageService {
  static async getAll(params: FetchImagesParams): Promise<FetchImagesResponse> {
    const order = params.sortType === "date" ? "desc" : "";

    const response = await axios.get<ApiResponse>(API_URL, {
      params: {
        name_like: params.searchQuery,
        _sort: params.sortType,
        _order: order,
        _limit: limit,
        _page: params.page,
      },
    });

    return {
      data: response.data.images.data,
      totalCount: Number(response.data.images["total_count"]),
      total_pages: response.data.images["total_pages"],
    };
  }
}

export default ImageService;

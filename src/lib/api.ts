import { URLS } from "@/constants/urls";
import axios from "axios";
import { clearAuth } from "./auth";

const baseURL = import.meta.env.VITE_APP_API_URL
export const api = axios.create({baseURL})

// 요청
api.interceptors.request.use((config)=> {
    const token = localStorage.getItem('accessToken')
    if(token) config.headers.Authorization = `Bearer ${token}`
    return config
})

// 응답
api.interceptors.response.use(
    (response) => response,
    (error)=> {
        if(error.response?.status === 401 && localStorage.getItem('accessToken')){
            clearAuth()
            window.location.href = URLS.LOGIN
        }
        return Promise.reject(error)
    }
)
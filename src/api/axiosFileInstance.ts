import axios, { type AxiosInstance } from "axios"

const API_BASE = import.meta.env.VITE_API_URL ?? "http://localhost:3000/api";

const apiFile:AxiosInstance = axios.create({
    baseURL:API_BASE,
    timeout:20000,
})

apiFile.interceptors.request.use((config)=>{
    const token = localStorage.getItem("token")
    if(token && config.headers){
        config.headers.Authorization= `Bearer ${token}`
    }
    if(config.data instanceof FormData && config.headers){
        delete config.headers['Content-Type']
    }
    return config
})


export default apiFile;
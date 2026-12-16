import axios from "axios";

const server = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  timeout: 5000
})

// 请求拦截器
server.interceptors.request.use(function (config) {
  const token = sessionStorage.getItem('token')
  if (token) {
    // 请求头携带token
    config.headers.Authorization = `Bearer ${token}`
  }
  return config;
}, function (error) {
  return Promise.reject(error);
});

// 响应拦截器
server.interceptors.response.use(function (response) {
  let data = response.data
  return data;
}, function (error) {
  return Promise.reject(error);
});

// 请求参数处理
const http = {
  get(url, params = {}) {
    return server.get(url, { params })
  },
  post(url, data = {}) {
    return server.post(url, data)
  },
  delete(url, params = {}) {
    return server.delete(url, { params })
  },
  put(url, data = {}) {
    return server.put(url, data)
  }
}

export default http
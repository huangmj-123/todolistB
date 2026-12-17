import { createRouter, createWebHistory } from 'vue-router'

const IndexView = ()=>import('@/views/IndexView.vue')
const testView = ()=>import('@/views/testView.vue')

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path:'/index',
      component:IndexView,
      meta:{
        title:'首页'
      }
    },
    {
      path:'/test',
      component:testView,
      meta:{
        title:'测试'
      }
    },
    {
      path:'/',
      redirect:'/index'
    }
  ],
})

// router.beforeEach((to, from) => {
//   const userInfo = sessionStorage.getItem("token");
//   const whiteList = ['/login', '/index']//白名单

//   document.title = to.meta.title 

//   if (userInfo) {
//     // 已登录直接放行
//     return true
//   } else {
//     // 未登录，白名单直接放行，否则跳登录
//     if (whiteList.includes(to.path)) {
//       return true
//     } else {
//       return '/login'
//     }
//   }
// })

export default router

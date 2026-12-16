import { defineStore } from 'pinia'

// 选项式写法
// export const useAppStore = defineStore({
//   id: 'app',
//   state: () => ({
//     count:0
//   }),
//   getters: {},
//   actions: {
//      increment() {
//       this.count++
//     }
//   }
// });

// 组合式写法

import { ref, computed } from 'vue'

export const useAppStore = defineStore('app', () => {
  const count = ref(0)

  const increment = () => {
    count.value++
  }

  return {
    count,
    increment
  }
});



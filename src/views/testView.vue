<template>
  <div class="todo-wrap">
    <div class="title">
      <h2>📝 待办事项管理</h2>
      <p class="tip">记录每日任务，勾选标记完成</p>
    </div>

    <!-- 添加任务区域 -->
    <div class="add-area">
      <input
        v-model="taskName"
        @keyup.enter="addTask"
        placeholder="输入新任务，回车快速添加"
      />
      <button @click="addTask">新增任务</button>
    </div>

    <!-- 统计信息 -->
    <div class="stat">
      <span>全部：{{ todoList.length }}</span>
      <span>未完成：{{ unFinishCount }}</span>
      <span>已完成：{{ finishCount }}</span>
      <button @click="clearFinished">清空已完成</button>
    </div>

    <!-- 任务列表 -->
    <ul class="todo-list">
      <li v-for="(item, idx) in todoList" :key="idx" :class="{done:item.finish}">
        <input type="checkbox" v-model="item.finish" />
        <span class="task-text">{{item.name}}</span>
        <button @click="delTask(idx)">删除</button>
      </li>
    </ul>
  </div>
</template>

<script setup>
import {ref, computed} from 'vue'
const taskName = ref('')
const todoList = ref([])

// 计算属性统计
const finishCount = computed(()=>{
  return todoList.value.filter(item=>item.finish).length
})
const unFinishCount = computed(()=>{
  return todoList.value.filter(item=>!item.finish).length
})

// 添加任务
const addTask = ()=>{
  const name = taskName.value.trim()
  if(!name) return
  todoList.value.push({
    name,
    finish:false
  })
  taskName.value = ''
}
// 删除任务
const delTask = (index)=>{
  todoList.value.splice(index,1)
}
// 清空已完成
const clearFinished = ()=>{
  todoList.value = todoList.value.filter(item=>!item.finish)
}
</script>

<style scoped>
.todo-wrap{
  width: 620px;
  margin: 40px auto;
  padding:24px;
  border-radius:12px;
  box-shadow: 0 2px 12px #00000018;
}
.title{
  text-align:center;
  margin-bottom:24px;
}
.title h2{
  margin:0;



  color:blue;

}
.tip{
  color:#888;
  margin:4px 0 0;
}
.add-area{
  display:flex;
  gap:10px;
  margin-bottom:16px;
}
.add-area input{
  flex:1;
  padding:10px 14px;
  border:1px solid #ddd;
  border-radius:6px;
  font-size:16px;
}
.add-area button{
  padding:0 18px;
  background:#409eff;
  color:#fff;
  border:none;
  border-radius:6px;
  cursor:pointer;
}
.stat{
  display:flex;
  gap:16px;
  align-items:center;
  margin-bottom:16px;
  font-size:14px;
  color:#555;
}
.stat button{
  margin-left:auto;
  padding:4px 10px;
  background:#f56c6c;
  color:white;
  border:none;
  border-radius:4px;
  cursor:pointer;
}
.todo-list{
  list-style:none;
  padding:0;
  margin:0;
}
.todo-list li{
  display:flex;
  align-items:center;
  gap:10px;
  padding:12px 8px;
  border-bottom:1px solid #eee;
}
.task-text{
  flex:1;
}
.done .task-text{
  text-decoration: line-through;
  color:#aaa;
}
li button{
  padding:4px 8px;
  background:#eee;
  border:none;
  border-radius:4px;
  cursor:pointer;
}
</style>

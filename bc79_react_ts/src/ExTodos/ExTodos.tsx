import React, { useState } from 'react'
import Form from './Form'
import List from './List'
import { I_Todo } from './type'

export default function ExTodos() {
    // tạo state listTodos có type là danh sách todo
    const todo1: I_Todo = {
        id: 1,
        title: "Làm bài tập",
        completed: true,
    }
    const [todos, setTodos] = useState<I_Todo[]>([todo1])
    const handleRemove = (id: number) => {
        return setTodos(todos.filter((item) => item.id != id));
    }
    const handleCreateTodo = (todo: I_Todo) => {
        const newTodo = [...todos, todo];
        setTodos(newTodo);
    }
    const handleChangeComplete = (id: number) => {
        console.log('✌️id --->', id);
        // từ id => index
        // todos[index].completed != todos[index].completed;
        setTodos((item) => {
            return item.map((todo) => {
                return todo.id == id ? { ...todo, completed: !todo.completed } : todo;
            })
        })
    }
    return (
        <div className='container'>
            <Form handleCreateTodo={handleCreateTodo} />
            <List todos={todos} handleChangeComplete={handleChangeComplete} handleRemove={handleRemove} />
        </div>
    )
}
//string[] | number[]
//Array<string> | Array<number>
//unit test | jest test

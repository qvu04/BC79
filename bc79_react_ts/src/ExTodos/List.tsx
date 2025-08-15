import React from 'react'
import { I_Todo } from './type';
import Item from './Item';
interface Props {
    todos: I_Todo[];
    handleRemove: (id: number) => void
    handleChangeComplete: (id: number) => void
}

export default function List({ todos, handleRemove, handleChangeComplete }: Props) {
    const renderListTodo = () => {
        return todos.map((item) => {
            return <Item key={item.id} data={item} handleChangeComplete={handleChangeComplete} handleRemove={handleRemove} />
        })

    }
    return (
        <div>{renderListTodo()}</div>
    )
}

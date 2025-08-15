import React, { useState } from 'react'
import { I_Todo } from './type';

interface Props {
    handleCreateTodo: (todo: I_Todo) => void;
 
}

export default function Form({ handleCreateTodo }: Props) {
    const [title, setTitle] = useState<string>("")
    const handleChangeTitle = (e: React.ChangeEvent<HTMLInputElement>) => {
        console.log(e.target.value);
        setTitle(e.target.value);
    }
    const handleSubmit = () => {
        const todo: I_Todo = {
            id: new Date().valueOf(),
            title: title,
            completed: false,
        };
        handleCreateTodo(todo);

    }
    return (
        <div className='row'>
            <div className='col-8'>
                <input onChange={handleChangeTitle} type="text" value={title} className='form-control p-3 mr-2' placeholder='Enter todo' />
            </div>
            <button onClick={handleSubmit} className='btn btn-primary col-2'>Add</button>
        </div>
    )
}

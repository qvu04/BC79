import React from 'react'

export default function Avatar(props) {
    // props: object chứa các datưa được truyền từ component cha vào

    console.log("Component con", props);
    return (
        <div className='p-20 bg-red-500'>
            <h2>Avatar</h2>
            <h3>UserName: {props.propsUserName}</h3>
            <h3>Age: {props.age}</h3>
            <button onClick={props.handleClick} className="button">Plus Age</button>
        </div>
    )
}

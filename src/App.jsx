import { useState } from 'react'
import './App.css'

function App() {
  const [text, setText] = useState("");

  const [todos, setTodos] = useState([]);

  const [editIndex, setEditIndex] = useState(null); //編集している箇所のインデックス番号を取得する場所

  const [editText, setEditText] = useState("");

  const handleInput = (e) => {
    setText(e.target.value);
  };

  const handleAdd = () => {
    setTodos([...todos, text]);
    console.log(todos);
    setText("");
  }
  const handleDelete = (index) => {
    const newTodos = todos.filter((todo, i) => {
      return i !== index;
    })
    setTodos(newTodos);
  };

  const handleEditInput = (e) => {
    setEditText(e.target.value);
  }

  const handleEdit = (index) => {
    setEditIndex(index);
    setEditText(todos[index]);
  }
  const handleEditSave=()=>{
    const newTodos = todos.map((todo,i)=> editIndex !== i ? todo:editText);
    setTodos(newTodos);
    setEditText("");
    setEditIndex(null);
  }
  return (
    <>
      <h1>TodoList</h1>
      <input
        onChange={handleInput}
        value={text}
        placeholder='文字を入力してください' />
      <button onClick={handleAdd}>追加</button>
      <ul>
        {todos.map((todo, index) => {
          return (
            <li key={index}>
              {editIndex === index ? (
                <>
                  <input 
                    value={editText}
                    onChange={handleEditInput} 
                    placeholder='変更内容を入力してください'/>
                  <button onClick={handleEditSave}>保存</button>
                </>
              ) : (
                <>
                  {todo}
                  <button onClick={() => handleDelete(index)}>削除</button>
                  <button onClick={() => handleEdit(index)}>編集</button>
                  <button>死ね</button>
                </>
              )}
            </li>
          );
        })}
      </ul >
    </>
  )
}

export default App

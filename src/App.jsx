import { useState, useEffect } from 'react'
import HeaderToDo from './components/HeaderToDo'
import DialogToDo from './components/DialogToDo'
import ItemToDo from './components/ItemToDo'

function App() {
  const [openDialog, setOpenDialog] = useState(false)
  const [dialogTitle, setDialogTitle] = useState("")
  const [inputValue, setInputValue] = useState("")
  const [idEdit, setIdEdit] = useState(null)
  const [filterToDo, setFilterToDo] = useState(JSON.parse(localStorage.getItem('list_todo')) || [
    {id: 1, title: 'Build a rocket ship', status: "completed"},
    {id: 2, title: 'Deploy to the moon', status: "progress"},
  ])
  const [search, setSearch] = useState(null)
  const [listToDo, setListToDo] = useState(JSON.parse(localStorage.getItem('list_todo')) || [
    {id: 1, title: 'Build a rocket ship', status: "completed"},
    {id: 2, title: 'Deploy to the moon', status: "progress"},
  ])
  



  const handleOpenDialog = () => {
    setOpenDialog(true),
    setDialogTitle("Add New Task")
  }
  const handleEditDialog = (id,value) => {
    setOpenDialog(true),
    setDialogTitle("Edit Task"),
    setInputValue(value),
    setIdEdit(id)
  }

  const handleSubmit = (id, value) => {
    setInputValue(value);
    if(id) {
      const newData = listToDo.map((item) => item.id === id ? {...item, title: value} : item)
      setListToDo(newData);
      setIdEdit(null);
    } else {
      const newData = {
        id: Date.now(),
        title: value,
        status: "progress",
      }
      setListToDo([...listToDo, newData]);
    }
    setOpenDialog(false);
  }

  const handleToggle = (id) => {
      if(listToDo.find((item) => item.id === id)){
        const newData = listToDo.map((item) => item.id === id ? {...item, status: item.status === "completed" ? "progress" : "completed"} : item)
        setListToDo(newData)
        setFilterToDo(newData)
      }
  }

  const handleDelete = (id) => {
    if(listToDo.find((item) => item.id === id)){
      const newData = listToDo.filter((item) => item.id !== id)
      setListToDo(newData)
    }
  }

  const handleFilter = (value) => {
    console.log("value",value)
    setSearch(value);
    if(value)
    {
      setFilterToDo(listToDo.filter((item) => item.status === value));
    } else {
      setFilterToDo(listToDo)
    } 
  }

  const handleSearch = (value) => {
    console.log("value",value)
    console.log("search", search)
    if(value)
    {
      setFilterToDo(listToDo.filter((item) => search ? item.status === search && item.title.toLowerCase().includes(value.toLowerCase()) : item.title.toLowerCase().includes(value.toLowerCase())));
      console.log("filterToDo", filterToDo);
    } 
    else 
    {
      setFilterToDo(listToDo.filter((item) => search ? item.status === search : item));
      console.log("filterToDo", filterToDo);
    } 
  }


  useEffect(() => {
    localStorage.setItem('list_todo', JSON.stringify(listToDo))
  },[listToDo])

  useEffect(() => {
    console.log("inputValue", inputValue); 
    setInputValue("");
  },[inputValue])

  const totalToDo = listToDo.length
  const totalCompleted = listToDo.filter((item) => item.status === "completed").length





  // const task = localStorage.getItem('task') ? JSON.parse(localStorage.getItem('task')) : [
  //   {id: 1, title: 'Build a rocket ship', status: "completed"},
  //   {id: 2, title: 'Deploy to the moon', status: "progress"},
  // ]
  // localStorage.setItem('task', JSON.stringify(task))
  return (
    <>
        <div className='p-[24px] min-h-screen bg-gradient-to-br from-pink-200 via-purple-200 to-blue-200'>
          <div className='max-w-[672px] ml-auto mr-auto p-8 bg-[#ffdf20] border-[#000] border-4 border-solid mb-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]'>
            <h1 className='font-[900] text-[36px] leading-[1.11111] text-center mb-2'>FUTURE TO DO LIST</h1>
            <p className='font-[700] text-[18px] leading-[1.55556] text-center mb-6'>Your mission control dashboard</p>
            <HeaderToDo totalToDo={totalToDo} totalCompleted={totalCompleted}/>
            <button className='text-[20px] font-[900] p-4 border-4 border-solid border-[#000] shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] w-[100%] bg-[#7bf1a8] leading-7 hover:translate-x-1 hover:translate-y-1 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all duration-200' onClick={handleOpenDialog}>Add New Task</button>
            <div className='mt-6 flex gap-3'>
              <button onClick={() => handleFilter()} className='w-full py-2 px-4 bg-[#ffdf20] shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] border-[3px] border-solid border-[#000] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-1 hover:translate-y-1 transition-all duration-200'>All</button>
              <button onClick={() => handleFilter("progress")} className='w-full py-2 px-4 bg-[#7bf1a8] shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] border-[3px] border-solid border-[#000] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-1 hover:translate-y-1 transition-all duration-200'>Active</button>
              <button onClick={() => handleFilter("completed")} className='w-full py-2 px-4 bg-[#ffb86a] shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] border-[3px] border-solid border-[#000] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-1 hover:translate-y-1 transition-all duration-200'>Completed</button>
            </div>
            <input onChange={(e) => handleSearch(e.target.value)} className='w-full border-[3px] border-solid border-[#000] mt-6 p-3 bg-[#fff] shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]' type="text" placeholder='Search tasks'/>
          </div>
          <ItemToDo listToDo={filterToDo} handleEditDialog={handleEditDialog} onToggle={handleToggle} onDelete={handleDelete}/>
          <DialogToDo open={openDialog} onOpenChange={setOpenDialog} title={dialogTitle} inputValue={inputValue} onSubmit={handleSubmit} idEdit={idEdit}/>
        </div>
    </>
  )
}

export default App

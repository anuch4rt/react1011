import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
//import App from './App.tsx'
import TouchList from './TodoList.tsx'
import Cour from './Course.tsx'
//import TodoListHookForm from './components/TodoListHookForm.tsx'
//import Zod from './components/Zod.tsx'
import RectForm from './components/RectForm.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/*TodoListHookForm />
    <Zod />
    App //*/}
    <TouchList />
    <Cour />
    <RectForm />
  </StrictMode>,
)

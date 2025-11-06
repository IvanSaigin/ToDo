import { Route, Routes } from 'react-router-dom';
import TodoList from './page/todoList';
import Calendar from './page/Calendar';
import Canvas from './page/Canvas';
import ImportantDate from './page/importantDate';
import NavBar from './component/NavBar/NavBar';
import style from './App.module.scss';
function App() {
  return (
    <div className={style.wrapper}>
      <NavBar />

      <Routes>
        <Route path="/todoList" element={<TodoList />} />
        <Route path="/Canvas" element={<Canvas />} />
        <Route path="/importantDate" element={<ImportantDate />} />
        <Route path="/Calendar" element={<Calendar />} />
      </Routes>
    </div>
  );
}

export default App;

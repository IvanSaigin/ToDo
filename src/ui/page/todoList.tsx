import { useState } from 'react';
import style from './todoList.module.scss';
import Arrow from '../assets/Arrow.svg';

const initialData = [
  {
    id: 1,
    title: 'Папка 1',
    open: true,
    doings: [
      { id: 1, text: 'Задача 1', date: '14.05.2004', type: 'simple' },
      { id: 2, text: 'Задача 2', date: '14.05.2004', type: 'red' },
    ],
  },
  {
    id: 2,
    title: 'Папка 2',
    open: true,
    doings: [
      { id: 3, text: 'Задача 3', date: '14.05.2004', type: 'blue' },
      { id: 4, text: 'Задача 4', date: '14.05.2004', type: 'yellow' },
    ],
  },
];

export default function TodoList() {
  const [folders, setFolders] = useState(initialData);
  const [openMenuFolder, setOpenMenuFolder] = useState(false);
  const [openMenuFolderActions, setOpenMenuFolderActions] = useState<number | null>(null);

  const toggleFolder = (e: React.MouseEvent, id: number) => {
    e.preventDefault();

    if (e.button === 0) {
      // Левая кнопка мыши — просто открыть/закрыть
      setFolders((prev) =>
        prev.map((folder) => (folder.id === id ? { ...folder, open: !folder.open } : folder)),
      );
      // Закрываем меню действий при обычном клике
      setOpenMenuFolderActions(null);
    } else if (e.button === 2) {
      // Правая кнопка мыши — открываем меню действий
      setOpenMenuFolderActions(id);
    }
  };

  const handlePlusClick = () => {
    setOpenMenuFolder((prev) => !prev);
    // Закрываем меню действий при клике на плюс
    setOpenMenuFolderActions(null);
  };

  // Закрытие меню действий при клике вне его
  const handleClickOutside = () => {
    setOpenMenuFolderActions(null);
  };

  return (
    <div className={style.wrapper_todolist} onClick={handleClickOutside}>
      <div className={style.wrapper_list}>
        {/* Заголовок */}
        <div className={style.title_section}>
          <div className={style.title}>
            <span className={style.icon}>🌸</span>
            <h2 className={style.text}>Список дел</h2>
          </div>
          <div className={style.plus_wrapper}>
            <span className={style.plus} onClick={handlePlusClick}>
              +
            </span>

            {openMenuFolder && (
              <div className={style.menufolder_popup} onClick={(e) => e.stopPropagation()}>
                <div>Новое дело</div>
                <div>Новая папка</div>
              </div>
            )}
          </div>
        </div>

        {/* Список папок */}
        <div className={style.section_list}>
          {folders.map((folder) => (
            <div className={style.folder} key={folder.id}>
              <div className={style.folder_data} onMouseDown={(e) => toggleFolder(e, folder.id)}>
                <div className={style.title_block}>
                  <img className={folder.open ? style.icon_open : style.icon_clouse} src={Arrow} />
                  <span className={style.title}>{folder.title}</span>
                </div>
                <span className={style.count_doings}>{folder.doings.length}</span>
              </div>

              {/* Меню действий папки */}
              {openMenuFolderActions === folder.id && (
                <div className={style.menu_popup} onClick={(e) => e.stopPropagation()}>
                  <div>Переименовать</div>
                  <div>Удалить</div>
                </div>
              )}

              {/* Список дел */}
              {folder.open && (
                <div className={style.doings_list}>
                  {folder.doings.map((doing) => (
                    <div className={style.doing} key={doing.id}>
                      <div className={style.check_title}>
                        <input
                          type="checkbox"
                          className={`${style.checkboxBase} ${style[doing.type]}`}
                        />
                        <span>{doing.text}</span>
                      </div>
                      <span>{doing.date}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className={style.wrapper_details}>123</div>
    </div>
  );
}

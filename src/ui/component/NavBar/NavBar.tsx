import styles from './NavBar.module.scss';
import Calendar from '../../assets/Calendar.svg';
import Canvas from '../../assets/Canvas.svg';
import List from '../../assets/List.svg';
import Date from '../../assets/Date.svg';

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const icons = [
  { id: 1, src: List, path: '/todoList' },
  { id: 2, src: Canvas, path: '/Canvas' },
  { id: 3, src: Date, path: '/importantDate' },
  { id: 4, src: Calendar, path: '/Calendar' },
];

export default function NavBar() {
  const [active, setActive] = useState<number | null>(null);
  const navigate = useNavigate();
  return (
    <div className={styles.wrapper}>
      {icons.map((elem) => {
        return (
          <div
            className={`${styles.link} ${active === elem.id ? styles.moved : ''}`}
            onClick={() => {
              setActive(elem.id);
              navigate(elem.path);
            }}
            key={elem.id}
          >
            <img src={elem.src} width={40} height={40} />
          </div>
        );
      })}
    </div>
  );
}

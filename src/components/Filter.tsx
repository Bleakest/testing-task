import { useDispatch } from "react-redux";
import { setFilter } from "src/store/taskSlice";

export const Filter = () => {
  const dispatch = useDispatch();

  return (
    <div className="task-list-toolbar">
      <button onClick={() => dispatch(setFilter("all"))}>Все</button>
      <button onClick={() => dispatch(setFilter("active"))}>Активные</button>
      <button onClick={() => dispatch(setFilter("completed"))}>
        Завершенные
      </button>
    </div>
  );
};

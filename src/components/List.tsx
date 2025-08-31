import { Item } from "./Item";

type Props = {
  items: Task[];
  onDelete: (id: Task["id"]) => void;
  onToggle: (id: Task["id"]) => void;
};

export const List = ({ items, onDelete, onToggle }: Props) => {
  const undoneTasks = items.filter((item) => !item.done);
  const doneTasks = items.filter((item) => item.done);

  const displayedUndoneTasks = undoneTasks.slice(0, 10);
  const displayedTasks = [...displayedUndoneTasks, ...doneTasks];

  return (
    <ul className="task-list tasks">
      {displayedTasks.map((item) => (
        <Item {...item} key={item.id} onDelete={onDelete} onToggle={onToggle} />
      ))}
    </ul>
  );
};

import { render, screen } from "@testing-library/react";
import { List } from "src/components/List";

it("отображение списка задач", () => {
  const onDelete = jest.fn();
  const onToggle = jest.fn();

  const items: Task[] = [
    {
      id: "1",
      header: "купить хлеб",
      done: false,
    },
    {
      id: "2",
      header: "купить молоко",
      done: false,
    },
    {
      id: "3",
      header: "выгулять собаку",
      done: true,
    },
  ];

  const { rerender, asFragment } = render(
    <List items={items} onDelete={onDelete} onToggle={onToggle} />
  );
  const firstRender = asFragment();

  items.pop();

  rerender(<List items={items} onDelete={onDelete} onToggle={onToggle} />);
  const secondRender = asFragment();

  expect(firstRender).toMatchDiffSnapshot(secondRender);
});

it("Список содержит не больше 10 невыполненных задач", () => {
  const onDelete = jest.fn();
  const onToggle = jest.fn();

  const items: Task[] = [];
  for (let i = 1; i <= 11; i++) {
    items.push({
      id: `undone-${i}`,
      header: `Невыполненная задача ${i}`,
      done: false,
    });
  }
  for (let i = 1; i <= 5; i++) {
    items.push({
      id: `done-${i}`,
      header: `Выполненная задача ${i}`,
      done: true,
    });
  }

  render(<List items={items} onDelete={onDelete} onToggle={onToggle} />);

  const undoneItems = screen.getAllByRole("checkbox", { checked: false });
  const doneItems = screen.getAllByRole("checkbox", { checked: true });

  expect(undoneItems).toHaveLength(10);
  expect(doneItems).toHaveLength(5);

  expect(screen.queryByText("Невыполненная задача 11")).not.toBeInTheDocument();
  expect(screen.getByText("Выполненная задача 1")).toBeInTheDocument();
  expect(screen.getByText("Выполненная задача 5")).toBeInTheDocument();
});

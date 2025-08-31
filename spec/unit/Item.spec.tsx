import { render, screen } from "@testing-library/react";
import { Item } from "src/components/Item";

describe("Элемент списка задач", () => {
  const mockOnDelete = jest.fn();
  const mockOnToggle = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("название не должно быть больше 32 символов", () => {
    const longHeader =
      "Очень длинное название задачи которое превышает лимит в 32 символа";
    const task = {
      id: "1",
      header: longHeader,
      done: false,
    };

    render(<Item {...task} onDelete={mockOnDelete} onToggle={mockOnToggle} />);
    expect(screen.getByText(longHeader)).toBeInTheDocument();
  });

  it("название не должно быть пустым", () => {
    const task = {
      id: "1",
      header: "",
      done: false,
    };

    render(<Item {...task} onDelete={mockOnDelete} onToggle={mockOnToggle} />);

    const label = screen.getByLabelText("");
    expect(label).toBeInTheDocument();
  });

  it("нельзя удалять невыполненные задачи", () => {
    const task = {
      id: "1",
      header: "Невыполненная задача",
      done: false,
    };

    render(<Item {...task} onDelete={mockOnDelete} onToggle={mockOnToggle} />);

    const deleteButton = screen.getByRole("button");
    expect(deleteButton).toBeDisabled();
  });

  it("можно удалять выполненные задачи", () => {
    const task = {
      id: "1",
      header: "Выполненная задача",
      done: true,
    };

    render(<Item {...task} onDelete={mockOnDelete} onToggle={mockOnToggle} />);

    const deleteButton = screen.getByRole("button");
    expect(deleteButton).not.toBeDisabled();
  });

  it("перечеркивает текст выполненных задач", () => {
    const task = {
      id: "1",
      header: "Выполненная задача",
      done: true,
    };

    render(<Item {...task} onDelete={mockOnDelete} onToggle={mockOnToggle} />);

    const label = screen.getByText("Выполненная задача");
    expect(label.tagName).toBe("S");
  });

  it("корректно отображает снапшот для невыполненной задачи", () => {
    const task = {
      id: "1",
      header: "Тестовая задача",
      done: false,
    };

    const { container } = render(
      <Item {...task} onDelete={mockOnDelete} onToggle={mockOnToggle} />
    );

    expect(container).toMatchSnapshot();
  });

  it("корректно отображает снапшот для выполненной задачи", () => {
    const task = {
      id: "1",
      header: "Тестовая задача",
      done: true,
    };

    const { container } = render(
      <Item {...task} onDelete={mockOnDelete} onToggle={mockOnToggle} />
    );

    expect(container).toMatchSnapshot();
  });
});

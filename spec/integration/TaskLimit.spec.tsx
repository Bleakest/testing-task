import { render, screen } from "@testing-library/react";
import ue from "@testing-library/user-event";
import { App } from "src/App";
import { JestStoreProvider } from "../utils/JestStoreProvider";
import * as taskSliceModule from "src/store/taskSlice";

const userEvent = ue.setup({
  advanceTimers: jest.advanceTimersByTime,
});

describe("Ограничение списка задач", () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.runOnlyPendingTimers();
    jest.useRealTimers();
  });

  it("не позволяет добавить более 10 невыполненных задач", async () => {
    jest.spyOn(taskSliceModule, "uncompleteCount").mockReturnValue(10);

    render(<App />, {
      wrapper: JestStoreProvider,
    });

    const input = screen.getByRole("textbox");
    const addButton = screen.getByRole("button", { name: /добавить/i });

    expect(input).toBeDisabled();
    expect(addButton).toBeDisabled();

    expect(input).toHaveAttribute(
      "placeholder",
      "Нельзя завести больше 10 невыполненных задач"
    );
  });

  it("блокирует добавление при достижении лимита через UI", async () => {
    jest.spyOn(taskSliceModule, "uncompleteCount").mockReturnValue(10);

    render(<App />, {
      wrapper: JestStoreProvider,
    });

    const input = screen.getByRole("textbox");
    const addButton = screen.getByRole("button", { name: /добавить/i });

    await userEvent.type(input, "Задача 11");

    expect(input).toHaveValue("");

    expect(addButton).toBeDisabled();
  });
});

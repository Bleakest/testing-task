import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Filter } from "src/components/Filter";
import { TaskList } from "src/modules/TaskList";
import { renderWithProviders } from "../utils/test-utils";

const userEventSetup = () => userEvent.setup({ advanceTimers: jest.advanceTimersByTime });

describe("Фильтрация списка задач", () => {
  const tasks = [
    { id: "1", header: "Купить хлеб", done: false },
    { id: "2", header: "Выучить Redux", done: true },
    { id: "3", header: "Написать тесты", done: false },
  ];

  const preloadedState = {
    taskList: {
      list: tasks,
      notification: "",
    },
  };

  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.runOnlyPendingTimers();
    jest.useRealTimers();
  });

  it("с включенным фильтром 'Активные' показывает только невыполненные задачи", async () => {
    const user = userEventSetup();
    renderWithProviders(
      <>
        <Filter />
        <TaskList />
      </>,
      { preloadedState }
    );

    const activeFilterButton = await screen.findByRole("button", { name: /активные/i });
    
    await user.click(activeFilterButton);

    await waitFor(() => {
      expect(screen.getByText("Купить хлеб")).toBeInTheDocument();
      expect(screen.getByText("Написать тесты")).toBeInTheDocument();
      expect(screen.queryByText("Выучить Redux")).not.toBeInTheDocument();
    });
  });

  it("с выключенным фильтром показывает все задачи", async () => {
    const user = userEventSetup();
    renderWithProviders(
      <>
        <Filter />
        <TaskList />
      </>,
      { preloadedState }
    );

    const activeFilterButton = await screen.findByRole("button", { name: /активные/i });
    await user.click(activeFilterButton);

    const allFilterButton = await screen.findByRole("button", { name: /все/i });
    await user.click(allFilterButton);

    await waitFor(() => {
      expect(screen.getByText("Купить хлеб")).toBeInTheDocument();
      expect(screen.getByText("Написать тесты")).toBeInTheDocument();
      expect(screen.getByText("Выучить Redux")).toBeInTheDocument();
    });
  });

  it("с включенным фильтром 'Завершенные' показывает только выполненные задачи", async () => {
    const user = userEventSetup();
    renderWithProviders(
      <>
        <Filter />
        <TaskList />
      </>,
      { preloadedState }
    );

    const completedFilterButton = await screen.findByRole("button", { name: /завершенные/i });
    await user.click(completedFilterButton);

    await waitFor(() => {
      expect(screen.getByText("Выучить Redux")).toBeInTheDocument();
      expect(screen.queryByText("Купить хлеб")).not.toBeInTheDocument();
      expect(screen.queryByText("Написать тесты")).not.toBeInTheDocument();
    });
  });
});
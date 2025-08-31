import { render, screen } from "@testing-library/react";
import ue from "@testing-library/user-event";
import { App } from "src/App";
import { JestStoreProvider } from "../utils/JestStoreProvider";
import * as taskSliceModule from "src/store/taskSlice";

const userEvent = ue.setup({
  advanceTimers: jest.advanceTimersByTime,
});

describe("Оповещение при выполнении задачи", () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.runOnlyPendingTimers();
    jest.useRealTimers();
  });

  it("появляется и содержит заголовок задачи", async () => {
    jest
      .spyOn(taskSliceModule, "getNotification")
      .mockReturnValue('Задача "Помыть посуду" завершена');

    render(<App />, {
      wrapper: JestStoreProvider,
    });

    expect(
      screen.getByText('Задача "Помыть посуду" завершена')
    ).toBeInTheDocument();
  });

  it("одновременно может отображаться только одно", async () => {
    jest
      .spyOn(taskSliceModule, "getNotification")
      .mockReturnValue("Последнее оповещение");

    render(<App />, {
      wrapper: JestStoreProvider,
    });

    expect(screen.getByText("Последнее оповещение")).toBeInTheDocument();
    expect(screen.queryByText("Первое оповещение")).not.toBeInTheDocument();
  });
});

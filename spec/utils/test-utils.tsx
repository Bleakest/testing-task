// src/utils/test-utils.tsx
import { configureStore } from '@reduxjs/toolkit'
import { Provider } from 'react-redux'
import taskListReducer from 'src/store/taskSlice'
import { ReactElement } from 'react'
import { render, RenderOptions } from '@testing-library/react'

export const createTestStore = (preloadedState = {}) => {
  return configureStore({
    reducer: {
      taskList: taskListReducer,
    },
    preloadedState,
  })
}

interface ExtendedRenderOptions extends RenderOptions {
  preloadedState?: any
}

export const renderWithProviders = (
  ui: ReactElement,
  {
    preloadedState = {},
    ...renderOptions
  }: ExtendedRenderOptions = {}
) => {
  const store = createTestStore(preloadedState)
  
  const Wrapper = ({ children }: { children: React.ReactNode }) => (
    <Provider store={store}>{children}</Provider>
  )

  return { store, ...render(ui, { wrapper: Wrapper, ...renderOptions }) }
}
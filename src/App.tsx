import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./routes/AppRoutes";
import type { FC } from "react";
import { Provider } from "react-redux";
import { store } from "./store";
import ErrorBoundary from "./components/ErrorBoundary/ErrorBoundary";

const App: FC = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
        <Provider store={store}>
          <AppRoutes />
        </Provider>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default App;

import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./routes/AppRoutes";
import type { FC } from "react";
import { Provider } from "react-redux";
import { store } from "./store";

const App: FC = () => {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </Provider>
  );
};

export default App;

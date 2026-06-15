import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import store from "../stores/Store";
import { RouterProvider } from "react-router-dom";
import { router } from "../router/Routes";

createRoot(document.getElementById("root")!).render(
  <Provider store={store}>
    <RouterProvider router={router} />
  </Provider>
);

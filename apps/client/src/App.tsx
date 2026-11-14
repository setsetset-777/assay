import { Fragment } from "react";
import { RouterProvider } from "@tanstack/react-router";
import { router } from "@/router";
import { Toaster } from "@/components/Toaster";

// Register the router instance for type safety
declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

function App() {
  return (
    <Fragment>
      <RouterProvider router={router} />
      <Toaster />
    </Fragment>
  );
}

export default App;

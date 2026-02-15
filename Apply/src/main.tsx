import { StrictMode } from "react";
import ReactDOM from "react-dom/client";
import {
  RouterProvider,
  createRouter,
  createRoute,
  createRootRoute,
} from "@tanstack/react-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import "./index.css";

// Components
import { App } from "./App";
import { StepLayout } from "./components/StepLayout";
import { IndexRoute } from "./routes/index";
import { Step1 } from "./routes/step1";
import { Step2 } from "./routes/step2";
import { Step3 } from "./routes/step3";
import { Step4 } from "./routes/step4";
import { Step5 } from "./routes/step5";
import { SuccessRoute } from "./routes/success";

// Create a client
const queryClient = new QueryClient();

// Create routes
const rootRoute = createRootRoute({
  component: App,
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: IndexRoute,
});

// Layout route for steps
const stepsLayoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: "steps",
  component: StepLayout,
});

const step1Route = createRoute({
  getParentRoute: () => stepsLayoutRoute,
  path: "/step1",
  component: Step1,
});

const step2Route = createRoute({
  getParentRoute: () => stepsLayoutRoute,
  path: "/step2",
  component: Step2,
});

const step3Route = createRoute({
  getParentRoute: () => stepsLayoutRoute,
  path: "/step3",
  component: Step3,
});

const step4Route = createRoute({
  getParentRoute: () => stepsLayoutRoute,
  path: "/step4",
  component: Step4,
});

const step5Route = createRoute({
  getParentRoute: () => stepsLayoutRoute,
  path: "/step5",
  component: Step5,
});

const successRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/success",
  component: SuccessRoute,
});

// Create the route tree
const routeTree = rootRoute.addChildren([
  indexRoute,
  stepsLayoutRoute.addChildren([
    step1Route,
    step2Route,
    step3Route,
    step4Route,
    step5Route,
  ]),
  successRoute,
]);

// Create the router
const router = createRouter({ routeTree });

// Register the router for type safety
declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

// Render the app
const rootElement = document.getElementById("root")!;
if (!rootElement.innerHTML) {
  const root = ReactDOM.createRoot(rootElement);
  root.render(
    <StrictMode>
      <QueryClientProvider client={queryClient}>
        <RouterProvider router={router} />
      </QueryClientProvider>
    </StrictMode>,
  );
}

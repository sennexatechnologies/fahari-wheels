import { createBrowserRouter } from "react-router";
import Layout from "./layout";
import {
  AboutPage,
  ContactPage,
  FleetPage,
  Home,
  NotFound,
  PrivacyPage,
  ServicePage,
  TermsPage,
  VehiclePage,
} from "./pages";

export default createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: "fleet", Component: FleetPage },
      { path: "fleet/:vehicleId", Component: VehiclePage },
      { path: "services/:serviceId", Component: ServicePage },
      { path: "about", Component: AboutPage },
      { path: "contact", Component: ContactPage },
      { path: "privacy", Component: PrivacyPage },
      { path: "terms", Component: TermsPage },
      { path: "*", Component: NotFound },
    ],
  },
]);

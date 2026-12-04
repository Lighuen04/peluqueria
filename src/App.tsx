import { useEffect, useMemo, useRef, useState } from "react";
import {
  appointments,
  formatARS,
  gallery,
  heroSlides,
  products,
  professionals,
  services,
  socialLinks,
  type Product,
  type Service,
} from "./data";

import Icon from "./components/ui/Icon";
import BookingDrawer from "./features/appointments/components/BookingDrawer";
import CartDrawer from "./features/cart/components/CartDrawer";
import PublicSite from "./pages/PublicSite";
import AdminPanel from "./pages/AdminPanel";

type IconName =
  | "arrow"
  | "bag"
  | "calendar"
  | "chart"
  | "check"
  | "chevron"
  | "clock"
  | "close"
  | "instagram"
  | "menu"
  | "minus"
  | "plus"
  | "search"
  | "settings"
  | "spark"
  | "users"
  | "whatsapp";

import Header from "./components/layout/Header";
import SectionHeading from "./components/ui/SectionHeading";


export default function App() {
  const [admin, setAdmin] = useState(false);
  return admin ? <AdminPanel onExit={() => setAdmin(false)} /> : <PublicSite onAdmin={() => setAdmin(true)} />;
}

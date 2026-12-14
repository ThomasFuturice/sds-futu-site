import { useAuth } from "sds-futu";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";

export default function App() {
  const { user } = useAuth();
  return user ? <HomePage /> : <LoginPage />;
}

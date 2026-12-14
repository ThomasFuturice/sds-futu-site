import { useAuth } from "sds-futu";
import LoginPage from "./pages/LoginPage";
import SignedInPage from "./pages/SignedInPage";

export default function App() {
  const { user } = useAuth();
  return user ? <SignedInPage /> : <LoginPage />;
}

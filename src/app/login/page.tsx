import { ALTCHA_ENABLED } from "@/lib/altcha";
import { LoginForm } from "./login-form";

export default function LoginPage() {
  return <LoginForm altchaEnabled={ALTCHA_ENABLED} />;
}

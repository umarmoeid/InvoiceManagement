import Button from "../components/Button";
import googleIcon from "../assets/google.png";
import microsoftIcon from "../assets/microsoft.png";

export default function Login() {
  return (
    <div className="w-screen h-screen flex flex-col justify-center items-center bg-white gap-10">
      <Button text="Continue with Google" icon={googleIcon} bgColor="bg-blue-600" />
      <Button text="Continue with Microsoft" icon={microsoftIcon} bgColor="bg-blue-800" />
    </div>
  );
}

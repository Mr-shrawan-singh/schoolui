import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema,type LoginFormData } from "../../schemas/authSchema";
import InputField from "../../components/form/InputField";
import Button from "../../components/Button";
import { loginUser } from "../../api/authApi";
import { setToken } from "../../utils/auth";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const Login = () => {
  const navigate = useNavigate();

  const { control, handleSubmit } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data: LoginFormData) => {
    try {
      const res = await loginUser(data);
   console.log("Login API Response:", res.data.data.token); // Debug log
      const token = res.data.data.token;
      setToken(token);

      toast.success("Login successful");
      navigate("/");
    } catch (err: any) {
      toast.error(err?.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">
      <div className="bg-white p-6 rounded shadow w-96">
        <h2 className="text-xl font-bold mb-4 text-center">
          Login
        </h2>

        <form onSubmit={handleSubmit(onSubmit)}>
          <InputField<LoginFormData>
            name="email"
            control={control}
            label="Email"
          />

          <InputField<LoginFormData>
            name="password"
            control={control}
            label="Password"
          />

          <Button label="Login" />
        </form>
      </div>
    </div>
  );
};

export default Login;
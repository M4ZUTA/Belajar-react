import { useState } from "react";
import { useNavigate, Navigate } from "react-router-dom";
import Input from "@/Pages/Auth/Components/Input";
import Label from "@/Pages/Auth/Components/Label";
import Button from "@/Pages/Auth/Components/Button";
import Card from "@/Pages/Auth/Components/Card";
import Heading from "@/Pages/Auth/Components/Heading";
import Form from "@/Pages/Auth/Components/Form";
import { login } from "@/Utils/Apis/AuthApi";
import { useAuthStateContext } from "@/Utils/Contexts/AuthContext";

import {
  toastSuccess,
  toastError,
} from "@/Utils/Helpers/ToastHelpers";

const Login = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const { user, setUser } = useAuthStateContext();

  if (user) return <Navigate to="/admin" />;

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const loggedInUser = await login(form.email.trim(), form.password);
      setUser(loggedInUser);
      toastSuccess("Login berhasil!");

      navigate("/admin/dashboard");
    } catch (err) {
      toastError(err.message || "Email atau password salah!");
    }
  };

  return (
    <Card className="max-w-md">
      <Heading as="h2">ADMIN-13361</Heading>

      <p className="text-center text-gray-600 mb-6">
        Login Admin Data Dosen
      </p>

      <Form onSubmit={handleSubmit}>
        <div>
          <Label htmlFor="email">Email</Label>
          <Input
            type="email"
            name="email"
            placeholder="Masukkan email"
            value={form.email}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <Label htmlFor="password">Password</Label>
          <Input
            type="password"
            name="password"
            placeholder="Masukkan password"
            value={form.password}
            onChange={handleChange}
            required
          />
        </div>

        <Button type="submit" className="w-full">
          Login
        </Button>
      </Form>
    </Card>
  );
};

export default Login;
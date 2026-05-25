import React, { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { authService } from "../../../services/auth.service";
import Footer from "../../../component/includes/footer";
import Navbar from "../../../component/includes/navbar";

export default function RegisterPage() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [passwordValid, setPasswordValid] = useState(false);

  const [passwordConditions, setPasswordConditions] = useState({
    hasUpperCase: false,
    hasLowerCase: false,
    hasNumber: false,
    hasSpecialChar: false,
    hasMinLength: false,
  });

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
    agreeToTerms: false,
  });

  // Password regex: Minimal 12 karakter
  const passwordRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{12,}$/;

  const validatePassword = (password: string) => {
    const conditions = {
      hasUpperCase: /[A-Z]/.test(password),
      hasLowerCase: /[a-z]/.test(password),
      hasNumber: /\d/.test(password),
      hasSpecialChar: /[@$!%*?&]/.test(password),
      hasMinLength: password.length >= 12,
    };

    setPasswordConditions(conditions);

    const isValid = passwordRegex.test(password);
    setPasswordValid(isValid);
    return isValid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (formData.password !== formData.confirmPassword) {
      setError("Password tidak cocok");
      return;
    }

    if (!formData.agreeToTerms) {
      setError("Anda harus menyetujui syarat dan ketentuan");
      return;
    }

    // Validasi kekuatan password
    if (!passwordValid) {
      setError("Password harus memenuhi semua syarat (minimal 12 karakter)");
      return;
    }

    try {
      setIsLoading(true);
      const response = await authService.register({
        username: formData.username,
        email: formData.email,
        password: formData.password,
      });

      navigate("/login", {
        state: {
          message: "Registrasi berhasil! Silakan masuk dengan akun baru Anda.",
        },
      });
    } catch (err: any) {
      setError(err.message || "Registrasi gagal. Silakan coba lagi.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    if (name === "password") {
      validatePassword(value);
    }

    if (error) setError("");
  };

  return (
    <div>
      <Navbar />
      <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8 mt-10">
        <div className="sm:mx-auto sm:w-full sm:max-w-md">
          <img
            src="/assets/logo.webp"
            alt="Logo"
            className="mx-auto h-12 w-auto rounded-xl"
          />
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            Daftar Sekarang
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Atau{" "}
            <a
              href="/login"
              className="font-medium text-blue-700 hover:text-blue-800"
            >
              sudah punya akun
            </a>
          </p>
        </div>

        <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
          <div className="bg-white py-8 px-4 shadow-md rounded-lg sm:px-10">
            {error && (
              <div className="mb-4 p-3 text-center text-red-600 text-sm bg-red-50 rounded-md">
                {error}
              </div>
            )}

            <form className="space-y-6" onSubmit={handleSubmit}>
              <div>
                <label htmlFor="username" className="block text-sm font-medium text-gray-700">
                  Username
                </label>
                <input
                  id="username"
                  name="username"
                  type="text"
                  required
                  value={formData.username}
                  onChange={handleChange}
                  className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                  placeholder="Username"
                  disabled={isLoading}
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                  placeholder="nama@email.com"
                  disabled={isLoading}
                />
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                  Password <span className="text-red-500">*</span>
                </label>
                <div className="mt-1 relative">
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    required
                    value={formData.password}
                    onChange={handleChange}
                    className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                    placeholder="Minimal 12 karakter"
                    disabled={isLoading}
                  />
                  <button
                    type="button"
                    className="absolute inset-y-0 right-0 pr-3 flex items-center"
                    onClick={() => setShowPassword(!showPassword)}
                    disabled={isLoading}
                  >
                    {showPassword ? <EyeOff className="h-5 w-5 text-gray-400" /> : <Eye className="h-5 w-5 text-gray-400" />}
                  </button>
                </div>

                {/* Password Strength Indicator */}
                <div className="mt-3 text-sm">
                  <p className="font-medium text-gray-700 mb-2">Password harus memenuhi:</p>
                  <div className="space-y-1 text-gray-600">
                    <div className="flex items-center">
                      <input type="checkbox" checked={passwordConditions.hasMinLength} disabled className="h-4 w-4 mr-2" />
                      <span>Minimal 12 karakter</span>
                    </div>
                    <div className="flex items-center">
                      <input type="checkbox" checked={passwordConditions.hasUpperCase} disabled className="h-4 w-4 mr-2" />
                      <span>Minimal 1 huruf besar (A-Z)</span>
                    </div>
                    <div className="flex items-center">
                      <input type="checkbox" checked={passwordConditions.hasLowerCase} disabled className="h-4 w-4 mr-2" />
                      <span>Minimal 1 huruf kecil (a-z)</span>
                    </div>
                    <div className="flex items-center">
                      <input type="checkbox" checked={passwordConditions.hasNumber} disabled className="h-4 w-4 mr-2" />
                      <span>Minimal 1 angka (0-9)</span>
                    </div>
                    <div className="flex items-center">
                      <input type="checkbox" checked={passwordConditions.hasSpecialChar} disabled className="h-4 w-4 mr-2" />
                      <span>Minimal 1 karakter khusus (@$!%*?&)</span>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700">
                  Konfirmasi Password
                </label>
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={showPassword ? "text" : "password"}
                  required
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                  placeholder="Masukkan ulang password"
                  disabled={isLoading}
                />
              </div>

              <div className="flex items-center">
                <input
                  id="agreeToTerms"
                  name="agreeToTerms"
                  type="checkbox"
                  checked={formData.agreeToTerms}
                  onChange={handleChange}
                  className="h-4 w-4 text-blue-700 focus:ring-blue-500 border-gray-300 rounded"
                  disabled={isLoading}
                />
                <label htmlFor="agreeToTerms" className="ml-2 block text-sm text-gray-900">
                  Saya setuju dengan{" "}
                  <a href="/terms" className="font-medium text-blue-700 hover:text-blue-800">
                    syarat dan ketentuan
                  </a>
                </label>
              </div>

              <div>
                <button
                  type="submit"
                  disabled={isLoading || !passwordValid}
                  className="w-full flex justify-center py-2 px-4 border border-transparent rounded-full shadow-sm text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition duration-300 disabled:opacity-50"
                >
                  {isLoading ? "Memproses..." : "Daftar"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
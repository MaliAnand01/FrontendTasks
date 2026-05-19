import React, { useState, useEffect } from "react";

const Task5Form = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState({ name: "", email: "", password: "" });
  const [touched, setTouched] = useState({
    name: false,
    email: false,
    password: false,
  });
  const [isFormValid, setIsFormValid] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({
      ...prev,
      [name]: true,
    }));
  };

  useEffect(() => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!/^[\w\.-]+@[\w\.-]+\.\w+$/.test(formData.email)) {
      newErrors.email = "Valid email is required";
    }

    if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    setErrors(newErrors);
    setIsFormValid(Object.keys(newErrors).length === 0);
  }, [formData]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isFormValid) {
      alert("Success! Form Submitted.");
    }
  };

  return (
    <div className="max-w-md mx-auto py-8">
      <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
        <div className="bg-indigo-600 px-8 py-6 text-white text-center">
          <h2 className="text-2xl font-bold">Create an Account</h2>
          <p className="text-indigo-200 text-sm mt-1">
            Task 5: Form Validation
          </p>
        </div>

        <form onSubmit={handleSubmit} className="px-8 py-8 space-y-6">
          <div>
            <label
              className="block text-sm font-medium text-gray-700 mb-2"
              htmlFor="name"
            >
              Full Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              onBlur={handleBlur}
              className={`w-full px-4 py-3 bg-gray-50 border rounded-xl focus:outline-none focus:bg-white focus:ring-2 transition-all text-gray-800 ${
                touched.name && errors.name
                  ? "border-red-300 focus:border-red-500 focus:ring-red-200"
                  : "border-gray-300 focus:border-indigo-500 focus:ring-indigo-200"
              }`}
              placeholder="John Doe"
            />
            {touched.name && errors.name && (
              <p className="text-red-500 text-xs font-medium mt-1 pl-1">
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label
              className="block text-sm font-medium text-gray-700 mb-2"
              htmlFor="email"
            >
              Email Address
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              onBlur={handleBlur}
              className={`w-full px-4 py-3 bg-gray-50 border rounded-xl focus:outline-none focus:bg-white focus:ring-2 transition-all text-gray-800 ${
                touched.email && errors.email
                  ? "border-red-300 focus:border-red-500 focus:ring-red-200"
                  : "border-gray-300 focus:border-indigo-500 focus:ring-indigo-200"
              }`}
              placeholder="john@example.com"
            />
            {touched.email && errors.email && (
              <p className="text-red-500 text-xs font-medium mt-1 pl-1">
                {errors.email}
              </p>
            )}
          </div>

          <div>
            <label
              className="block text-sm font-medium text-gray-700 mb-2"
              htmlFor="password"
            >
              Password
            </label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              onBlur={handleBlur}
              className={`w-full px-4 py-3 bg-gray-50 border rounded-xl focus:outline-none focus:bg-white focus:ring-2 transition-all text-gray-800 ${
                touched.password && errors.password
                  ? "border-red-300 focus:border-red-500 focus:ring-red-200"
                  : "border-gray-300 focus:border-indigo-500 focus:ring-indigo-200"
              }`}
              placeholder="••••••••"
            />
            {touched.password && errors.password && (
              <p className="text-red-500 text-xs font-medium mt-1 pl-1">
                {errors.password}
              </p>
            )}
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={!isFormValid}
              className={`w-full text-white font-bold py-3 px-4 rounded-xl focus:outline-none focus:ring-4 active:scale-[0.98] transition-all ${
                isFormValid
                  ? "bg-indigo-600 hover:bg-indigo-700 focus:ring-indigo-200"
                  : "bg-gray-300 cursor-not-allowed opacity-70"
              }`}
            >
              Sign Up
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Task5Form;

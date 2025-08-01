"use client";
import React, { useState } from "react";
import * as Yup from "yup";
import { useFormik } from "formik";
import styles from "./login.module.css";
import { IoIosEye, IoIosEyeOff } from "react-icons/io";

import { loginUser } from "@/services/auth";
import { useRouter } from "next/navigation";

const LoginForm: React.FC = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const formik = useFormik({
    initialValues: {
      phone: "",
      password: "",
    },
    validationSchema: Yup.object({
      phone: Yup.string()
        .required("Telefon nömrəsi vacibdir")
        .matches(
          /^\+994(50|51|55|70|77|10)[0-9]{7}$/,
          "Düzgün nömrə forması daxil edin"
        ),
      password: Yup.string().required("Parol vacibdir"),
    }),
    onSubmit: async (values) => {
      setLoading(true);
      setError("");

      
      try {
        // Telefon nömrəsini olduğu kimi göndər (artıq +994 ilə başlayır)
        const response = await loginUser({
          phone: values.phone,
          password: values.password,
        });
        localStorage.setItem("access_token", response.data.tokens.access_token);
        localStorage.setItem("user", JSON.stringify(response.data.profile));

        router.push("/");
      } catch (err: any) {
        setError(err.response?.data?.message || "Giriş zamanı xəta baş verdi");
      } finally {
        setLoading(false);
      }
    },
  });

  return (
    <div className={styles.container}>
      <form onSubmit={formik.handleSubmit} className={styles.form}>
        {error && (
          <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-lg text-sm">
            {error}
          </div>
        )}
        <label>Telefon nömrəsi</label>
        <input
          type="text"
          name="phone"
          placeholder="+994551234567"
          value={formik.values.phone}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          className={styles.input}
          disabled={loading}
          maxLength={13}
        />
        {formik.touched.phone && formik.errors.phone && (
          <div className={styles.error}>{formik.errors.phone}</div>
        )}
        <label>Parol</label>
        <div className={styles.passwordWrapper}>
          <input
            type={showPassword ? "text" : "password"}
            name="password"
            placeholder="********"
            value={formik.values.password}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            className={styles.input}
            disabled={loading}
          />
          <span
            onClick={() => setShowPassword(!showPassword)}
            className={styles.eyeIcon}
          >
            {showPassword ? <IoIosEyeOff /> : <IoIosEye />}
          </span>
        </div>
        {formik.touched.password && formik.errors.password && (
          <div className={styles.error}>{formik.errors.password}</div>
        )}


        {error && <div className="text-red-500 mb-2">{error}</div>}

        <button
          type="submit"
          style={{ backgroundColor: '#92D871' }}
          className="w-full h-12 rounded-lg text-white text-lg font-semibold mt-2 transition-colors duration-200 hover:brightness-95 disabled:brightness-75"
          disabled={loading}
        >
          {loading ? "Yüklənir..." : "Daxil ol"}
        </button>
      </form>
    </div>
  );
};

export default LoginForm; 
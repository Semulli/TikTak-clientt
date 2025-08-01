"use client";
import React, { useState } from "react";
import * as Yup from "yup";
import { useFormik } from "formik";
import styles from "./register.module.css";
import { IoIosEye, IoIosEyeOff } from "react-icons/io";
import { registerUser } from "@/services/auth";
import { useRouter } from "next/navigation";

const RegisterForm: React.FC = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const formik = useFormik({
    initialValues: {
      name: "",
      phone: "",
      password: "",
    },
    validationSchema: Yup.object({
      name: Yup.string().required("Ad, Soyad vacibdir"),
      phone: Yup.string()
        .required("Telefon nömrəsi vacibdir")
        .matches(/^\+994(50|51|55|70|77|10)[0-9]{7}$/, "Düzgün nömrə forması daxil edin"),
      password: Yup.string().required("Parol vacibdir"),
    }),
    onSubmit: async (values) => {
      setLoading(true);
      setError("");
      try {
        // Telefon nömrəsini olduğu kimi göndər (artıq +994 ilə başlayır)
        await registerUser({ full_name: values.name, phone: values.phone, password: values.password });
        router.push("/login");
      } catch (err: any) {
        setError(err.response?.data?.message || "Xəta baş verdi");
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
        <label>Ad, Soyad</label>
        <input
          type="text"
          name="name"
          placeholder="Ad, Soyad"
          value={formik.values.name}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          className={styles.input}
          disabled={loading}
        />
        {formik.touched.name && formik.errors.name && (
          <div className={styles.error}>{formik.errors.name}</div>
        )}
        <label>Telefon nömrəsi</label>
        <div style={{ display: "flex", alignItems: "center", width: "100%" }}>
          <input
            type="text"
            name="phone"
            placeholder="+994551234567"
            value={formik.values.phone}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            className={styles.input}
            style={{ borderRadius: "8px", height: "48px", fontSize: "16px", fontWeight: 500, border: "1px solid #e5e7eb", width: "100%" }}
            disabled={loading}
            maxLength={13}
          />
        </div>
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
          {loading ? "Yüklənir..." : "Tamamla"}
        </button>
      </form>
    </div>
  );
};

export default RegisterForm;

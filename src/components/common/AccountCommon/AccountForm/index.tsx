"use client";
import React, { useEffect, useState, useRef } from "react";
import { getProfile, updateProfile, uploadFile } from "@/services/fetchDatas";
import { UserFormData } from "@/interface";
import { toast } from "react-hot-toast";
import { ROUTER } from "@/constant/router";
import { useRouter } from "next/navigation";

interface ExtendedUserFormData extends UserFormData {
  img_url?: string;
  
}

export default function AccountForm() {
  const { push } = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const initialData: ExtendedUserFormData = {
    full_name: "",
    phone: "",
    email: "",
    address: "",
    password: "",
    confirmPassword: "",
    img_url: "",
    
  };

  const [formData, setFormData] = useState<ExtendedUserFormData>(initialData);
  const [loading, setLoading] = useState(false);
  const [imageUploading, setImageUploading] = useState(false);

  // Məlumatların ilk dəfə gətirilməsi
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const profile = await getProfile();

        setFormData((prev) => ({
          ...prev,
          full_name: profile.full_name || "",
          phone: profile.phone || "",
          email: profile.email || "",
          address: profile.address || "",
          img_url: profile.img_url || "",
          // password və confirmPassword boş saxlanılır
        }));
      } catch (error) {
        toast.error("Profil məlumatları alınmadı.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleImageClick = () => {
    fileInputRef.current?.click();
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Fayl ölçüsünü yoxla (məs. 5MB)
    if (file.size > 5 * 1024 * 1024) {
      toast.error("Şəkil ölçüsü 5MB-dan çox ola bilməz.");
      return;
    }

    // Fayl tipini yoxla
    if (!file.type.startsWith("image/")) {
      toast.error("Yalnız şəkil faylları yükləmək olar.");
      return;
    }

    try {
      setImageUploading(true);
      const result = await uploadFile(file);
      setFormData((prev) => ({
        ...prev,
        img_url: result.url,
      }));
      toast.success("Şəkil uğurla yükləndi.");
    } catch (error) {
      toast.error("Şəkil yüklənmədi.");
      console.error("Image upload error:", error);
    } finally {
      setImageUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (formData.password && formData.password !== formData.confirmPassword) {
      toast.error("Şifrələr uyğun deyil.");
      return;
    }

    try {
      setLoading(true);
      const { confirmPassword, ...payload } = formData;
      await updateProfile(payload);
      toast.success("Profil uğurla yeniləndi.");
      push(ROUTER.HOME);
    } catch (error) {
      toast.error("Məlumatları yeniləmək mümkün olmadı.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full p-6 bg-white rounded-lg shadow-sm space-y-6"
    >
      <h2 className="text-xl font-semibold text-gray-800">
        Əlaqə məlumatlarınız
      </h2>

      {/* Profil şəkli bölməsi */}
      <div className="flex flex-col items-center space-y-4">
        <div className="relative">
          <div
            className="w-24 h-24 rounded-full border-2 border-dashed border-gray-300 bg-gray-50 flex items-center justify-center cursor-pointer hover:border-[#91DC7A] hover:bg-green-50 transition-all duration-300 overflow-hidden group"
            onClick={handleImageClick}
          >
            {formData.img_url && formData.img_url.trim() !== '' ? (
              <img
                src={formData.img_url}
                alt="Profil şəkli"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="text-gray-400 text-center group-hover:text-[#91DC7A] transition-colors duration-300">
                <svg className="w-10 h-10 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <span className="text-xs font-medium">Şəkil əlavə et</span>
              </div>
            )}
          </div>
          {imageUploading && (
            <div className="absolute inset-0 bg-black bg-opacity-50 rounded-full flex items-center justify-center">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div>
            </div>
          )}
        </div>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleImageUpload}
          className="hidden"
        />
        <p className="text-xs text-gray-400 text-center max-w-xs">
          Şəkil yükləmək üçün klikləyin (JPG, PNG - max 5MB)
        </p>
      </div>

      <div className="flex flex-wrap gap-x-6 gap-y-4">
        <div className="w-full md:w-[calc(50%-12px)]">
          <label className="block text-sm font-medium text-gray-700">
            Adınız
          </label>
          <input
            type="text"
            name="full_name"
            value={formData.full_name}
            onChange={handleChange}
            placeholder="Adınız"
            className="w-full mt-1 p-2 border border-gray-300 rounded-md bg-gray-100"
          />
        </div>

        <div className="w-full md:w-[calc(50%-12px)]">
          <label className="block text-sm font-medium text-gray-700">
            Telefon nömrəsi
          </label>
          <input
            type="text"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="(+994) _ / __ / __ / __"
            className="w-full mt-1 p-2 border border-gray-300 rounded-md bg-gray-100"
          />
        </div>

        <div className="w-full md:w-[calc(50%-12px)]">
          <label className="block text-sm font-medium text-gray-700">
            E-mail
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="w-full mt-1 p-2 border border-gray-300 rounded-md bg-gray-100"
          />
        </div>

        <div className="w-full md:w-[calc(50%-12px)]">
          <label className="block text-sm font-medium text-gray-700">
            Ünvan
          </label>
          <input
            type="text"
            name="address"
            value={formData.address}
            onChange={handleChange}
            placeholder="Ünvanınız"
            className="w-full mt-1 p-2 border border-gray-300 rounded-md bg-gray-100"
          />
        </div>
      </div>
      <div>
        <h3 className="text-lg font-semibold text-gray-800">
          Şifrənin yenilənməsi
        </h3>
        <p className="text-xs text-gray-500">Ehtiyac yoxdursa boş buraxın</p>

        <div className="flex flex-wrap gap-x-6 gap-y-4 mt-2">
          <div className="w-full md:w-[calc(50%-12px)]">
            <label className="block text-sm font-medium text-gray-700">
              Yeni Şifrə
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Yeni Şifrə"
              className="w-full mt-1 p-2 border border-gray-300 rounded-md bg-gray-100"
            />
          </div>

          <div className="w-full md:w-[calc(50%-12px)]">
            <label className="block text-sm font-medium text-gray-700">
              Yeni Şifrənin təkrarı
            </label>
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Yeni Şifrənin təkrarı"
              className="w-full mt-1 p-2 border border-gray-300 rounded-md bg-gray-100"
            />
          </div>
        </div>
      </div>
      <div className=" flex justify-center">
        <button
          type="submit"
          disabled={loading || imageUploading}
          className= "bg-[#91DC7A] w-[390px] text-white font-semibold px-6 py-2 mt-4 rounded-md disabled:opacity-70"
        >
          {loading ? "Yüklənir..." : "Məlumatları yenilə"}
        </button>
      </div>
       
    </form>
  );
}
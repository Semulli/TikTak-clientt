import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaLinkedinIn,
  FaTelegramPlane,
  FaTiktok,
  FaWhatsapp,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-200 pt-10 pb-6">
      {/* Top section */}
      <div className="container px-[30px] flex flex-col lg:flex-row justify-between flex-wrap gap-8">
        {/* Left Columns */}
        <div className="flex flex-wrap gap-12">
          {/* Şirkət */}
          <div>
            <h3 className="text-lg font-semibold text-green-900 mb-3">Şirkət</h3>
            <ul className="space-y-2 text-gray-700">
              <li><a href="#">Xüsusi təkliflər</a></li>
              <li><a href="#">Haqqımızda</a></li>
              <li><a href="#">Kartlar</a></li>
              <li><a href="#">İcarəyə verməyə yeriniz var?</a></li>
            </ul>
          </div>

          {/* Digər */}
          <div>
            <h3 className="text-lg font-semibold text-green-900 mb-3">Digər</h3>
            <ul className="space-y-2 text-gray-700">
              <li><a href="#">Onlayn market</a></li>
              <li><a href="#">Marketlərimiz</a></li>
              <li><a href="#">Korporativ satış</a></li>
            </ul>
          </div>

          {/* Hüquq */}
          <div>
            <h3 className="text-lg font-semibold text-green-900 mb-3">Hüquq</h3>
            <ul className="space-y-2 text-gray-700">
              <li><a href="#">İstifadə şərtləri</a></li>
              <li><a href="#">İmtina</a></li>
            </ul>
          </div>

          {/* Career + Xidmət */}
          <div>
            <h3 className="text-lg font-semibold text-green-900 mb-3 invisible">Hidden</h3>
            <ul className="space-y-2 text-gray-700">
              <li><a href="#">Xəbərlər</a></li>
              <li><a href="#">Karyera</a></li>
              <li><a href="#">Müştəri xidmətləri</a></li>
            </ul>
          </div>
        </div>

        {/* Subscription section */}
        <div className="w-full lg:w-auto">
          <h3 className="text-lg font-semibold text-green-900 mb-3">Yeniliklərə abunə olun</h3>
          <form className="flex flex-col sm:flex-row items-center gap-2">
            <input
              type="email"
              placeholder="E-mail daxil edin"
              className="w-full sm:w-64 px-4 py-2 border border-gray-300 rounded-md focus:outline-none"
            />
            <button
              type="submit"
              className="bg-green-700 text-white px-6 py-2 rounded-md hover:bg-green-800"
            >
              Göndər
            </button>
          </form>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="max-w-7xl mx-auto mt-10 px-4 flex flex-col md:flex-row justify-between items-center gap-4 border-t border-gray-200 pt-6">
        {/* Left Text */}
        <p className="text-sm text-gray-600">
          © 2025 TIK TAK Azerbaijan Supermarket. Bütün hüquqlar qorunur
        </p>

        {/* Middle: Site by */}
    

        {/* Social Icons */}
        <div className="flex items-center gap-4">
          <FaFacebookF className="text-green-700 bg-green-100 p-2 rounded-full w-9 h-9" />
          <FaInstagram className="text-green-700 bg-green-100 p-2 rounded-full w-9 h-9" />
          <FaYoutube className="text-green-700 bg-green-100 p-2 rounded-full w-9 h-9" />
          <FaLinkedinIn className="text-green-700 bg-green-100 p-2 rounded-full w-9 h-9" />
          <FaTelegramPlane className="text-green-700 bg-green-100 p-2 rounded-full w-9 h-9" />
          <FaTiktok className="text-green-700 bg-green-100 p-2 rounded-full w-9 h-9" />
          <FaWhatsapp className="text-green-700 bg-green-100 p-2 rounded-full w-9 h-9" />
        </div>
      </div>
    </footer>
  );
};

export default Footer;

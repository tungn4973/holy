import React, { useState } from "react";
import { FaUser, FaEnvelope, FaPhone, FaMapMarkerAlt, FaEdit, FaSave, FaTimes, FaWallet } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const PersonalInfo = () => {
  const navigate = useNavigate();
  
  // State để quản lý thông tin người dùng
  const [user, setUser] = useState({
    name: "Nguyễn Văn A",
    email: "nguyenvana@example.com",
    phone: "0123 456 789",
    address: "Hà Nội, Việt Nam",
    avatar: "https://picsum.photos/seed/user123/150/150.jpg",
    balance: 1500000, // Thêm số dư tài khoản
  });
  
  // State để quản lý thông tin tạm thời khi chỉnh sửa
  const [editUser, setEditUser] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    avatar: "",
    balance: 0,
  });
  
  // State để quản lý chế độ xem/chỉnh sửa
  const [isEditing, setIsEditing] = useState(false);
  
  // State để quản lý lỗi validation
  const [errors, setErrors] = useState({});
  
  // State để quản lý hiệu ứng
  const [isHovered, setIsHovered] = useState(false);

  // Bắt đầu chế độ chỉnh sửa
  const handleEdit = () => {
    setEditUser({ ...user });
    setIsEditing(true);
    setErrors({});
  };

  // Hủy chỉnh sửa
  const handleCancel = () => {
    setIsEditing(false);
    setErrors({});
  };

  // Lưu thông tin sau khi chỉnh sửa
  const handleSave = () => {
    // Validation đơn giản
    const newErrors = {};
    if (!editUser.name.trim()) {
      newErrors.name = "Vui lòng nhập họ và tên";
    }
    if (!editUser.email.trim()) {
      newErrors.email = "Vui lòng nhập email";
    } else if (!/\S+@\S+\.\S+/.test(editUser.email)) {
      newErrors.email = "Email không hợp lệ";
    }
    if (!editUser.phone.trim()) {
      newErrors.phone = "Vui lòng nhập số điện thoại";
    }
    if (!editUser.address.trim()) {
      newErrors.address = "Vui lòng nhập địa chỉ";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Cập nhật thông tin người dùng
    setUser({ ...editUser });
    setIsEditing(false);
  };

  // Xử lý thay đổi giá trị input
  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditUser({
      ...editUser,
      [name]: value,
    });
    // Xóa lỗi khi người dùng bắt đầu nhập
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: "",
      });
    }
  };

  // Chuyển đến trang nạp tiền
  const handleNavigateToTopUp = () => {
    navigate("/AboutUs/TopUp");
  };

  return (
    <div className="w-full h-screen bg-gradient-to-br from-blue-50 to-indigo-100 font-oswald flex flex-col">
      <h1 className="text-4xl font-bold text-indigo-800 py-8 text-center">Thông tin cá nhân</h1>
      
      <div className="flex-grow flex items-center justify-center px-4 pb-8">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden w-full max-w-6xl">
          {/* Header with avatar */}
          <div className="bg-gradient-to-r from-indigo-500 to-purple-600 p-6 text-white">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="relative">
                  <img 
                    src={user.avatar} 
                    alt="Profile" 
                    className="w-24 h-24 rounded-full border-4 border-white shadow-lg object-cover"
                  />
                  {isEditing && (
                    <div className="absolute bottom-0 right-0 bg-white rounded-full p-1 shadow-md">
                      <FaEdit className="text-indigo-600 text-sm" />
                    </div>
                  )}
                </div>
                <div className="ml-6">
                  <h2 className="text-2xl font-semibold">{user.name}</h2>
                  <p className="text-indigo-100">Quản lý thông tin cá nhân của bạn</p>
                </div>
              </div>
              
              {/* Hiển thị số dư tài khoản */}
              <div className="text-right">
                <p className="text-indigo-100 text-sm">Số dư tài khoản</p>
                <p className="text-3xl font-bold">{user.balance.toLocaleString('vi-VN')} đ</p>
              </div>
            </div>
          </div>
          
          <div className="p-8">
            {isEditing ? (
              // Form chỉnh sửa
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="flex items-center text-sm font-semibold text-gray-700 mb-2">
                    <FaUser className="mr-2 text-indigo-500" />
                    Họ và tên
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={editUser.name}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all ${
                      errors.name ? "border-red-500 bg-red-50" : "border-gray-300"
                    }`}
                    placeholder="Nhập họ và tên của bạn"
                  />
                  {errors.name && (
                    <p className="mt-2 text-sm text-red-500 flex items-center">
                      <span className="mr-1">⚠️</span> {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label className="flex items-center text-sm font-semibold text-gray-700 mb-2">
                    <FaEnvelope className="mr-2 text-indigo-500" />
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={editUser.email}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all ${
                      errors.email ? "border-red-500 bg-red-50" : "border-gray-300"
                    }`}
                    placeholder="email@example.com"
                  />
                  {errors.email && (
                    <p className="mt-2 text-sm text-red-500 flex items-center">
                      <span className="mr-1">⚠️</span> {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label className="flex items-center text-sm font-semibold text-gray-700 mb-2">
                    <FaPhone className="mr-2 text-indigo-500" />
                    Điện thoại
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={editUser.phone}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all ${
                      errors.phone ? "border-red-500 bg-red-50" : "border-gray-300"
                    }`}
                    placeholder="Số điện thoại của bạn"
                  />
                  {errors.phone && (
                    <p className="mt-2 text-sm text-red-500 flex items-center">
                      <span className="mr-1">⚠️</span> {errors.phone}
                    </p>
                  )}
                </div>

                <div>
                  <label className="flex items-center text-sm font-semibold text-gray-700 mb-2">
                    <FaMapMarkerAlt className="mr-2 text-indigo-500" />
                    Địa chỉ
                  </label>
                  <input
                    type="text"
                    name="address"
                    value={editUser.address}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all ${
                      errors.address ? "border-red-500 bg-red-50" : "border-gray-300"
                    }`}
                    placeholder="Địa chỉ của bạn"
                  />
                  {errors.address && (
                    <p className="mt-2 text-sm text-red-500 flex items-center">
                      <span className="mr-1">⚠️</span> {errors.address}
                    </p>
                  )}
                </div>

                <div className="flex gap-3 mt-8 md:col-span-2 justify-center">
                  <button
                    onClick={handleSave}
                    onMouseEnter={() => setIsHovered(true)}
                    onMouseLeave={() => setIsHovered(false)}
                    className="flex items-center px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-lg hover:from-indigo-600 hover:to-purple-700 transition-all transform hover:scale-105 shadow-md"
                  >
                    <FaSave className="mr-2" />
                    Lưu thông tin
                  </button>
                  <button
                    onClick={handleCancel}
                    className="flex items-center px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-all transform hover:scale-105"
                  >
                    <FaTimes className="mr-2" />
                    Hủy
                  </button>
                </div>
              </div>
            ) : (
              // Chế độ xem thông tin
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center mr-4">
                    <FaUser className="text-indigo-600" />
                  </div>
                  <div className="flex-grow">
                    <h3 className="text-lg font-semibold text-gray-800">Họ và tên</h3>
                    <p className="text-gray-600 mt-1">{user.name}</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center mr-4">
                    <FaEnvelope className="text-indigo-600" />
                  </div>
                  <div className="flex-grow">
                    <h3 className="text-lg font-semibold text-gray-800">Email</h3>
                    <p className="text-gray-600 mt-1">{user.email}</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center mr-4">
                    <FaPhone className="text-indigo-600" />
                  </div>
                  <div className="flex-grow">
                    <h3 className="text-lg font-semibold text-gray-800">Điện thoại</h3>
                    <p className="text-gray-600 mt-1">{user.phone}</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center mr-4">
                    <FaMapMarkerAlt className="text-indigo-600" />
                  </div>
                  <div className="flex-grow">
                    <h3 className="text-lg font-semibold text-gray-800">Địa chỉ</h3>
                    <p className="text-gray-600 mt-1">{user.address}</p>
                  </div>
                </div>
                
                <div className="md:col-span-2 mt-4 pt-6 border-t border-gray-200 flex justify-center gap-4">
                  <button
                    onClick={handleEdit}
                    className="flex items-center px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-lg hover:from-indigo-600 hover:to-purple-700 transition-all transform hover:scale-105 shadow-md"
                  >
                    <FaEdit className="mr-2" />
                    Chỉnh sửa thông tin
                  </button>
                  <button
                    onClick={handleNavigateToTopUp}
                    className="flex items-center px-6 py-3 bg-gradient-to-r from-green-500 to-teal-600 text-white rounded-lg hover:from-green-600 hover:to-teal-700 transition-all transform hover:scale-105 shadow-md"
                  >
                    <FaWallet className="mr-2" />
                    Nạp tiền
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PersonalInfo;
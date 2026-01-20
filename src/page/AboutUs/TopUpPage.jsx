// src/page/AboutUs/TopUpPage.jsx
import React, { useState } from "react";
import { FaArrowLeft, FaCreditCard, FaUniversity, FaWallet, FaMoneyBillWave } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const TopUpPage = () => {
  const navigate = useNavigate();
  const [selectedAmount, setSelectedAmount] = useState("");
  const [customAmount, setCustomAmount] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [currentBalance] = useState(1500000); // Giả sử lấy từ state global hoặc API
  const [isProcessing, setIsProcessing] = useState(false);

  const presetAmounts = [100000, 200000, 500000, 1000000, 2000000];

  const handleAmountSelect = (amount) => {
    setSelectedAmount(amount);
    setCustomAmount("");
  };

  const handleCustomAmountChange = (e) => {
    setCustomAmount(e.target.value);
    setSelectedAmount("");
  };
  
  const handleTopUp = () => {
    const amount = Number(customAmount) || selectedAmount;
    if (!amount || amount <= 0) {
      alert("Vui lòng chọn hoặc nhập số tiền hợp lệ.");
      return;
    }
    
    setIsProcessing(true);
    
    // Mô phỏng xử lý thanh toán
    setTimeout(() => {
      alert(`Yêu cầu nạp ${amount.toLocaleString('vi-VN')} đ bằng phương thức ${
        paymentMethod === 'card' ? 'Thẻ tín dụng/Ghi nợ' : 
        paymentMethod === 'bank' ? 'Chuyển khoản ngân hàng' : 'Ví điện tử'
      } đã được gửi!`);
      setIsProcessing(false);
      // Sau khi nạp thành công, quay về trang thông tin cá nhân
      navigate("/AboutUs/PersonalInfo"); 
    }, 2000);
  };

  return (
    <div className="w-full h-screen bg-gradient-to-br from-green-50 to-teal-100 font-oswald flex flex-col">
      <div className="p-6">
        <button
          onClick={() => navigate(-1)} // Quay lại trang trước
          className="flex items-center text-teal-700 hover:text-teal-900 transition-colors"
        >
          <FaArrowLeft className="mr-2" />
          <span className="font-semibold">Quay lại</span>
        </button>
      </div>
      
      <div className="flex-grow flex items-center justify-center px-4 pb-8">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden w-full max-w-2xl">
          <div className="bg-gradient-to-r from-green-500 to-teal-600 p-6 text-white text-center">
            <h1 className="text-3xl font-bold">Nạp tiền vào tài khoản</h1>
            <p className="text-green-100 mt-2">Số dư hiện tại: <span className="font-bold text-xl">{currentBalance.toLocaleString('vi-VN')} đ</span></p>
          </div>

          <div className="p-8 space-y-8">
            {/* Chọn số tiền */}
            <div>
              <h2 className="text-xl font-semibold text-gray-800 mb-4">Chọn số tiền nạp</h2>
              <div className="grid grid-cols-3 gap-3">
                {presetAmounts.map(amount => (
                  <button
                    key={amount}
                    onClick={() => handleAmountSelect(amount)}
                    className={`py-3 px-4 rounded-lg font-semibold border-2 transition-all transform hover:scale-105 ${
                      selectedAmount === amount
                      ? 'border-teal-500 bg-teal-50 text-teal-700'
                      : 'border-gray-300 text-gray-700 hover:border-gray-400'
                    }`}
                  >
                    {(amount / 1000).toFixed(0)}k
                  </button>
                ))}
              </div>
              <div className="mt-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">Hoặc nhập số tiền khác</label>
                <input
                  type="number"
                  value={customAmount}
                  onChange={handleCustomAmountChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                  placeholder="Nhập số tiền (VND)"
                />
              </div>
            </div>

            {/* Chọn phương thức thanh toán */}
            <div>
              <h2 className="text-xl font-semibold text-gray-800 mb-4">Phương thức thanh toán</h2>
              <div className="space-y-3">
                <label className="flex items-center p-4 border rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                  <input
                    type="radio"
                    name="payment"
                    value="card"
                    checked={paymentMethod === 'card'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="mr-3 text-teal-600 focus:ring-teal-500"
                  />
                  <FaCreditCard className="mr-3 text-gray-600" />
                  <span className="font-medium">Thẻ tín dụng/Ghi nợ</span>
                </label>
                <label className="flex items-center p-4 border rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                  <input
                    type="radio"
                    name="payment"
                    value="bank"
                    checked={paymentMethod === 'bank'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="mr-3 text-teal-600 focus:ring-teal-500"
                  />
                  <FaUniversity className="mr-3 text-gray-600" />
                  <span className="font-medium">Chuyển khoản ngân hàng</span>
                </label>
                <label className="flex items-center p-4 border rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                  <input
                    type="radio"
                    name="payment"
                    value="wallet"
                    checked={paymentMethod === 'wallet'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="mr-3 text-teal-600 focus:ring-teal-500"
                  />
                  <FaWallet className="mr-3 text-gray-600" />
                  <span className="font-medium">Ví điện tử</span>
                </label>
              </div>
            </div>

            {/* Nút xác nhận */}
            <button
              onClick={handleTopUp}
              disabled={isProcessing}
              className={`w-full flex items-center justify-center px-6 py-4 bg-gradient-to-r from-green-500 to-teal-600 text-white text-lg font-bold rounded-lg transition-all transform hover:scale-105 shadow-md ${
                isProcessing ? 'opacity-70 cursor-not-allowed' : 'hover:from-green-600 hover:to-teal-700'
              }`}
            >
              {isProcessing ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
                  Đang xử lý...
                </>
              ) : (
                <>
                  <FaMoneyBillWave className="mr-3" />
                  Xác nhận nạp tiền
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopUpPage;
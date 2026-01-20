import React, { useState, useEffect, useRef } from "react";
import { FaClock, FaPlay, FaCheckCircle, FaTimesCircle, FaArrowLeft, FaEdit, FaTrash, FaPlus } from "react-icons/fa";

const Skills = () => {
  // State để quản lý danh sách kỹ năng
  const [skills, setSkills] = useState([
    { 
      id: 1, 
      title: "Kỹ năng hồi sức", 
      desc: "Mô tả tóm tắt về kỹ năng hồi sức",
      timeLimit: 300, // thời gian giới tính bằng giây (5 phút)
      questions: {
        'questions': [
          {
            'question_id': 1, 
            'text': 'Khi thực hiện hồi sức tim phổi (CPR), tỷ lệ ép tim và thổi ngạt đúng là?', 
            'answers': [
              {'text': '30 ép tim : 2 thổi ngạt', 'correct': true}, 
              {'text': '15 ép tim : 2 thổi ngạt', 'correct': false}, 
              {'text': '30 ép tim : 1 thổi ngạt', 'correct': false}
            ]
          }, 
          {
            'question_id': 2, 
            'text': 'Vị trí đúng khi đặt bệnh nhân để thực hiện hồi sức là?', 
            'answers': [
              {'text': 'Nằm ngửa trên mặt phẳng cứng', 'correct': true}, 
              {'text': 'Nằm nghiêng', 'correct': false}, 
              {'text': 'Ngồi thẳng', 'correct': false}
            ]
          }
        ]
      }
    },
    { 
      id: 2, 
      title: "Kỹ năng dinh dưỡng", 
      desc: "Mô tả tóm tắt về dinh dưỡng cho người cao tuổi",
      timeLimit: 600, // 10 phút
      questions: {
        'questions': [
          {
            'question_id': 1, 
            'text': 'Nhu cầu calo hàng ngày cho người cao tuổi ít vận động là khoảng?', 
            'answers': [
              {'text': '1600-2000 calo', 'correct': true}, 
              {'text': '2500-3000 calo', 'correct': false}, 
              {'text': '1200-1500 calo', 'correct': false}
            ]
          }
        ]
      }
    },
    { 
      id: 3, 
      title: "Kỹ năng giao tiếp", 
      desc: "Mô tả tóm tắt về giao tiếp và chăm sóc tinh thần",
      timeLimit: 480, // 8 phút
      questions: {
        'questions': [
          {
            'question_id': 1, 
            'text': 'Kỹ thuật lắng nghe tích cực bao gồm những yếu tố nào?', 
            'answers': [
              {'text': 'Duy trì giao tiếp bằng mắt và gật đầu', 'correct': true}, 
              {'text': 'Ngắt lời để đưa ra lời khuyên', 'correct': false}, 
              {'text': 'Sử dụng điện thoại trong khi người khác nói', 'correct': false}
            ]
          }
        ]
      }
    },
  ]);
  
  // State để quản lý kỹ năng đang được chỉnh sửa
  const [editingSkill, setEditingSkill] = useState(null);
  
  // State để quản lý form thêm kỹ năng mới
  const [showAddForm, setShowAddForm] = useState(false);
  const [newSkill, setNewSkill] = useState({ title: "", desc: "", timeLimit: 300 });
  
  // State để quản lý lỗi validation
  const [errors, setErrors] = useState({});
  
  // State cho phần trắc nghiệm
  const [showQuiz, setShowQuiz] = useState(false);
  const [currentSkill, setCurrentSkill] = useState(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [quizResults, setQuizResults] = useState({ correct: 0, total: 0, percentage: 0 });
  const intervalRef = useRef(null);

  // Bắt đầu chỉnh sửa một kỹ năng
  const handleEdit = (skill) => {
    setEditingSkill({ ...skill });
    setErrors({});
  };

  // Hủy chỉnh sửa
  const handleCancelEdit = () => {
    setEditingSkill(null);
    setErrors({});
  };

  // Lưu thay đổi kỹ năng
  const handleSaveEdit = () => {
    // Validation
    const newErrors = {};
    if (!editingSkill.title.trim()) {
      newErrors.title = "Vui lòng nhập tên kỹ năng";
    }
    if (!editingSkill.desc.trim()) {
      newErrors.desc = "Vui lòng nhập mô tả kỹ năng";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Cập nhật kỹ năng trong danh sách
    setSkills(skills.map(skill => 
      skill.id === editingSkill.id ? editingSkill : skill
    ));
    setEditingSkill(null);
  };

  // Xóa một kỹ năng
  const handleDelete = (id) => {
    if (window.confirm("Bạn có chắc chắn muốn xóa kỹ năng này?")) {
      setSkills(skills.filter(skill => skill.id !== id));
    }
  };

  // Thay đổi giá trị trong form chỉnh sửa
  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditingSkill({
      ...editingSkill,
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

  // Thay đổi giá trị trong form thêm mới
  const handleNewSkillChange = (e) => {
    const { name, value } = e.target;
    setNewSkill({
      ...newSkill,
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

  // Thêm kỹ năng mới
  const handleAddSkill = () => {
    // Validation
    const newErrors = {};
    if (!newSkill.title.trim()) {
      newErrors.title = "Vui lòng nhập tên kỹ năng";
    }
    if (!newSkill.desc.trim()) {
      newErrors.desc = "Vui lòng nhập mô tả kỹ năng";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Thêm kỹ năng mới vào danh sách
    const newId = Math.max(...skills.map(s => s.id), 0) + 1;
    setSkills([...skills, { 
      ...newSkill, 
      id: newId,
      questions: { 'questions': [] } // Khởi tạo với danh sách câu hỏi rỗng
    }]);
    setNewSkill({ title: "", desc: "", timeLimit: 300 });
    setShowAddForm(false);
  };

  // Hủy thêm kỹ năng mới
  const handleCancelAdd = () => {
    setNewSkill({ title: "", desc: "", timeLimit: 300 });
    setShowAddForm(false);
    setErrors({});
  };

  // Bắt đầu bài trắc nghiệm
  const startQuiz = (skill) => {
    setCurrentSkill(skill);
    setCurrentQuestionIndex(0);
    setSelectedAnswers({});
    setTimeRemaining(skill.timeLimit);
    setQuizCompleted(false);
    setShowQuiz(true);
  };

  // Xử lý khi chọn câu trả lời
  const handleAnswerSelect = (questionId, answerIndex) => {
    setSelectedAnswers({
      ...selectedAnswers,
      [questionId]: answerIndex
    });
  };

  // Chuyển đến câu hỏi tiếp theo
  const nextQuestion = () => {
    if (currentQuestionIndex < currentSkill.questions.questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      finishQuiz();
    }
  };

  // Quay lại câu hỏi trước
  const prevQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  // Hoàn thành bài trắc nghiệm
  const finishQuiz = () => {
    clearInterval(intervalRef.current);
    
    // Tính điểm
    let correctCount = 0;
    currentSkill.questions.questions.forEach(question => {
      const selectedAnswerIndex = selectedAnswers[question.question_id];
      if (selectedAnswerIndex !== undefined && question.answers[selectedAnswerIndex].correct) {
        correctCount++;
      }
    });
    
    const totalQuestions = currentSkill.questions.questions.length;
    const percentage = Math.round((correctCount / totalQuestions) * 100);
    
    setQuizResults({
      correct: correctCount,
      total: totalQuestions,
      percentage: percentage
    });
    setQuizCompleted(true);
  };

  // Đóng bài trắc nghiệm
  const closeQuiz = () => {
    clearInterval(intervalRef.current);
    setShowQuiz(false);
    setCurrentSkill(null);
    setCurrentQuestionIndex(0);
    setSelectedAnswers({});
    setTimeRemaining(0);
    setQuizCompleted(false);
  };

  // Định dạng thời gian từ giây thành phút:giây
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Effect cho bộ đếm thời gian
  useEffect(() => {
    if (showQuiz && !quizCompleted && timeRemaining > 0) {
      intervalRef.current = setInterval(() => {
        setTimeRemaining(prevTime => {
          if (prevTime <= 1) {
            finishQuiz();
            return 0;
          }
          return prevTime - 1;
        });
      }, 1000);
      
      return () => clearInterval(intervalRef.current);
    }
  }, [showQuiz, quizCompleted, timeRemaining]);

  return (
    <div className="w-full h-screen bg-gradient-to-br from-blue-50 to-indigo-100 font-oswald flex flex-col">
      <div className="container mx-auto px-4 py-8 flex-grow">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-indigo-800">Kỹ năng</h1>
          <button
            onClick={() => setShowAddForm(true)}
            className="flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors shadow-md"
          >
            <FaPlus className="mr-2" />
            Thêm kỹ năng mới
          </button>
        </div>

        {/* Form thêm kỹ năng mới */}
        {showAddForm && (
          <div className="mb-6 p-6 bg-white rounded-xl shadow-lg">
            <h2 className="text-xl font-medium mb-4">Thêm kỹ năng mới</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Tên kỹ năng
                </label>
                <input
                  type="text"
                  name="title"
                  value={newSkill.title}
                  onChange={handleNewSkillChange}
                  className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.title ? "border-red-500" : "border-gray-300"
                  }`}
                />
                {errors.title && (
                  <p className="mt-1 text-sm text-red-500">{errors.title}</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Mô tả
                </label>
                <textarea
                  name="desc"
                  value={newSkill.desc}
                  onChange={handleNewSkillChange}
                  rows="3"
                  className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.desc ? "border-red-500" : "border-gray-300"
                  }`}
                />
                {errors.desc && (
                  <p className="mt-1 text-sm text-red-500">{errors.desc}</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Thời gian giới hạn (phút)
                </label>
                <input
                  type="number"
                  name="timeLimit"
                  value={newSkill.timeLimit / 60}
                  onChange={(e) => setNewSkill({...newSkill, timeLimit: parseInt(e.target.value) * 60})}
                  className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.timeLimit ? "border-red-500" : "border-gray-300"
                  }`}
                />
                {errors.timeLimit && (
                  <p className="mt-1 text-sm text-red-500">{errors.timeLimit}</p>
                )}
              </div>
              <div className="flex gap-2">
                <button
                  onClick={handleAddSkill}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Lưu
                </button>
                <button
                  onClick={handleCancelAdd}
                  className="px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition-colors"
                >
                  Hủy
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Danh sách kỹ năng */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill) => (
            <div key={skill.id} className="p-6 bg-white rounded-xl shadow-lg">
              {editingSkill && editingSkill.id === skill.id ? (
                // Form chỉnh sửa
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Tên kỹ năng
                    </label>
                    <input
                      type="text"
                      name="title"
                      value={editingSkill.title}
                      onChange={handleEditChange}
                      className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                        errors.title ? "border-red-500" : "border-gray-300"
                      }`}
                    />
                    {errors.title && (
                      <p className="mt-1 text-sm text-red-500">{errors.title}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Mô tả
                    </label>
                    <textarea
                      name="desc"
                      value={editingSkill.desc}
                      onChange={handleEditChange}
                      rows="3"
                      className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                        errors.desc ? "border-red-500" : "border-gray-300"
                      }`}
                    />
                    {errors.desc && (
                      <p className="mt-1 text-sm text-red-500">{errors.desc}</p>
                    )}
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={handleSaveEdit}
                      className="px-3 py-1 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      Lưu
                    </button>
                    <button
                      onClick={handleCancelEdit}
                      className="px-3 py-1 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition-colors"
                    >
                      Hủy
                    </button>
                  </div>
                </div>
              ) : (
                // Hiển thị thông tin
                <>
                  <h3 className="text-lg font-medium mb-2">{skill.title}</h3>
                  <p className="text-sm text-gray-600 mb-4">{skill.desc}</p>
                  <div className="flex items-center text-sm text-gray-500 mb-4">
                    <FaClock className="mr-1" />
                    <span>Thời gian: {formatTime(skill.timeLimit)}</span>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => startQuiz(skill)}
                      className="flex items-center px-3 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
                    >
                      <FaPlay className="mr-1" />
                      Làm bài trắc nghiệm
                    </button>
                    <button
                      onClick={() => handleEdit(skill)}
                      className="px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      <FaEdit />
                    </button>
                    <button
                      onClick={() => handleDelete(skill.id)}
                      className="px-3 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                    >
                      <FaTrash />
                    </button>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Modal trắc nghiệm */}
      {showQuiz && currentSkill && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-hidden flex flex-col">
            {/* Header của modal trắc nghiệm */}
            <div className="bg-gradient-to-r from-indigo-500 to-purple-600 p-4 text-white">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-semibold">{currentSkill.title}</h2>
                <button
                  onClick={closeQuiz}
                  className="p-2 rounded-full hover:bg-white hover:bg-opacity-20 transition-colors"
                >
                  <FaTimesCircle size={20} />
                </button>
              </div>
              <div className="flex justify-between items-center mt-2">
                <span className="text-sm">
                  Câu {currentQuestionIndex + 1} / {currentSkill.questions.questions.length}
                </span>
                <div className="flex items-center">
                  <FaClock className="mr-1" />
                  <span className={`font-bold ${timeRemaining < 60 ? 'text-red-300' : ''}`}>
                    {formatTime(timeRemaining)}
                  </span>
                </div>
              </div>
            </div>

            {/* Nội dung trắc nghiệm */}
            <div className="flex-grow p-6 overflow-auto">
              {!quizCompleted ? (
                <div>
                  <h3 className="text-lg font-medium mb-4">
                    {currentSkill.questions.questions[currentQuestionIndex].text}
                  </h3>
                  <div className="space-y-3">
                    {currentSkill.questions.questions[currentQuestionIndex].answers.map((answer, index) => (
                      <div
                        key={index}
                        onClick={() => handleAnswerSelect(
                          currentSkill.questions.questions[currentQuestionIndex].question_id, 
                          index
                        )}
                        className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                          selectedAnswers[currentSkill.questions.questions[currentQuestionIndex].question_id] === index
                            ? 'border-indigo-500 bg-indigo-50'
                            : 'border-gray-300 hover:bg-gray-50'
                        }`}
                      >
                        <div className="flex items-center">
                          <div className={`w-5 h-5 rounded-full border-2 mr-3 flex items-center justify-center ${
                            selectedAnswers[currentSkill.questions.questions[currentQuestionIndex].question_id] === index
                              ? 'border-indigo-500'
                              : 'border-gray-400'
                          }`}>
                            {selectedAnswers[currentSkill.questions.questions[currentQuestionIndex].question_id] === index && (
                              <div className="w-3 h-3 rounded-full bg-indigo-500"></div>
                            )}
                          </div>
                          <span>{answer.text}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                // Kết quả trắc nghiệm
                <div className="text-center py-8">
                  <div className="mb-6">
                    <div className={`inline-flex items-center justify-center w-20 h-20 rounded-full mb-4 ${
                      quizResults.percentage >= 80 ? 'bg-green-100' : 
                      quizResults.percentage >= 60 ? 'bg-yellow-100' : 'bg-red-100'
                    }`}>
                      <span className={`text-3xl font-bold ${
                        quizResults.percentage >= 80 ? 'text-green-600' : 
                        quizResults.percentage >= 60 ? 'text-yellow-600' : 'text-red-600'
                      }`}>
                        {quizResults.percentage}%
                      </span>
                    </div>
                    <h3 className="text-2xl font-semibold mb-2">
                      {quizResults.percentage >= 80 ? 'Xuất sắc!' : 
                       quizResults.percentage >= 60 ? 'Khá tốt!' : 'Cần cố gắng hơn!'}
                    </h3>
                    <p className="text-gray-600">
                      Bạn đã trả lời đúng {quizResults.correct} / {quizResults.total} câu hỏi
                    </p>
                  </div>
                  <button
                    onClick={closeQuiz}
                    className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
                  >
                    Đóng
                  </button>
                </div>
              )}
            </div>

            {/* Footer của modal trắc nghiệm */}
            {!quizCompleted && (
              <div className="p-4 border-t flex justify-between">
                <button
                  onClick={prevQuestion}
                  disabled={currentQuestionIndex === 0}
                  className={`flex items-center px-4 py-2 rounded-lg ${
                    currentQuestionIndex === 0
                      ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  <FaArrowLeft className="mr-2" />
                  Câu trước
                </button>
                <button
                  onClick={nextQuestion}
                  className="flex items-center px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
                >
                  {currentQuestionIndex === currentSkill.questions.questions.length - 1 ? 'Hoàn thành' : 'Câu tiếp'}
                  {currentQuestionIndex < currentSkill.questions.questions.length - 1 && (
                    <FaArrowLeft className="ml-2 transform rotate-180" />
                  )}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Skills;
// 導入 React 的 useState Hook，用來管理組件的狀態
import { useState } from 'react';

// 定義登入頁面組件
function LoginPage() {
  // === 狀態管理 ===
  // 用 useState 儲存表單數據
  const [email, setEmail] = useState(''); // 儲存郵箱
  const [password, setPassword] = useState(''); // 儲存密碼
  const [rememberMe, setRememberMe] = useState(false); // 記住我的勾選狀態

  // 錯誤訊息狀態
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');

  // 顯示/隱藏密碼
  const [showPassword, setShowPassword] = useState(false);

  // 載入狀態（當點擊登入按鈕後顯示載入動畫）
  const [isLoading, setIsLoading] = useState(false);

  // 成功訊息
  const [successMessage, setSuccessMessage] = useState('');

  // === 驗證函數 ===
  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) {
      setEmailError('請輸入郵箱地址');
      return false;
    }
    if (!emailRegex.test(email)) {
      setEmailError('請輸入有效的郵箱地址');
      return false;
    }
    setEmailError(''); // 清除錯誤訊息
    return true;
  };

  // 驗證密碼是否符合要求
  const validatePassword = (password: string): boolean => {
    if (!password) {
      setPasswordError('請輸入密碼');
      return false;
    }
    if (password.length < 6) {
      setPasswordError('密碼長度至少需要 6 個字符');
      return false;
    }
    setPasswordError(''); // 清除錯誤訊息
    return true;
  };

  // === 事件處理函數 ===
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // 清除之前的成功訊息
    setSuccessMessage('');

    // 驗證所有欄位
    const isEmailValid = validateEmail(email);
    const isPasswordValid = validatePassword(password);

    // 如果有任何欄位驗證失敗，就不繼續
    if (!isEmailValid || !isPasswordValid) {
      return;
    }

    // 開始載入
    setIsLoading(true);

    // 模擬 API 請求（實際專案中這裡會是真正的 API 調用）
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));

      console.log('登入信息:', {
        email,
        password,
        rememberMe
      });

      // 顯示成功訊息
      setSuccessMessage('登入成功！');

      // 實際專案中，這裡會：
      // 1. 調用後端 API
      // 2. 儲存 token
      // 3. 跳轉到首頁

    } catch (error) {
      console.error('登入失敗:', error);
      setPasswordError('登入失敗，請稍後再試');
    } finally {
      // 無論成功或失敗，都停止載入動畫
      setIsLoading(false);
    }
  };

  return (
    // 外層容器：使用 Tailwind 創建全螢幕漸變背景
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 p-4">
      {/* 登入卡片 */}
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8">
        {/* 標題區域 */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            歡迎回來
          </h1>
          <p className="text-gray-600">
            請登入您的帳戶
          </p>
        </div>

        {/* 成功訊息 */}
        {successMessage && (
          <div className="mb-6 p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg">
            {successMessage}
          </div>
        )}

        {/* 登入表單 */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* 郵箱輸入框 */}
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
              郵箱地址
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                // 當用戶輸入時清除錯誤訊息
                if (emailError) setEmailError('');
              }}
              onBlur={() => validateEmail(email)} // 當失去焦點時驗證
              className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 transition-all ${
                emailError
                  ? 'border-red-500 focus:ring-red-500'
                  : 'border-gray-300 focus:ring-blue-500'
              }`}
              placeholder="your@email.com"
            />
            {/* 顯示錯誤訊息 */}
            {emailError && (
              <p className="mt-1 text-sm text-red-500">{emailError}</p>
            )}
          </div>

          {/* 密碼輸入框 */}
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
              密碼
            </label>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (passwordError) setPasswordError('');
                }}
                onBlur={() => validatePassword(password)}
                className={`w-full pl-4 pr-12 py-3 border rounded-lg focus:outline-none focus:ring-2 transition-all ${
                  passwordError
                    ? 'border-red-500 focus:ring-red-500'
                    : 'border-gray-300 focus:ring-blue-500'
                }`}
                placeholder="請輸入密碼"
              />
              {/* 顯示/隱藏密碼按鈕 */}
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 transition-colors focus:outline-none"
                aria-label={showPassword ? '隱藏密碼' : '顯示密碼'}
              >
                {showPassword ? (
                  // 眼睛斜線圖標（隱藏密碼）
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
                  </svg>
                ) : (
                  // 眼睛圖標（顯示密碼）
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                )}
              </button>
            </div>
            {/* 顯示錯誤訊息 */}
            {passwordError && (
              <p className="mt-1 text-sm text-red-500">{passwordError}</p>
            )}
          </div>

          {/* 記住我 & 忘記密碼 */}
          <div className="flex items-center justify-between">
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              />
              <span className="ml-2 text-sm text-gray-700">記住我</span>
            </label>
            <a href="#" className="text-sm text-blue-600 hover:text-blue-800 hover:underline">
              忘記密碼？
            </a>
          </div>

          {/* 登入按鈕 */}
          <button
            type="submit"
            disabled={isLoading}
            className={`w-full py-3 px-4 rounded-lg text-white font-medium transition-all ${
              isLoading
                ? 'bg-gray-400 cursor-not-allowed'
                : 'bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 hover:shadow-lg transform hover:-translate-y-0.5'
            }`}
          >
            {isLoading ? (
              <span className="flex items-center justify-center">
                <svg className="animate-spin h-5 w-5 mr-3" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                登入中...
              </span>
            ) : (
              '登入'
            )}
          </button>
        </form>

        {/* 註冊連結 */}
        <div className="mt-6 text-center">
          <p className="text-sm text-gray-600">
            還沒有帳戶？{' '}
            <a href="#" className="text-blue-600 hover:text-blue-800 font-medium hover:underline">
              立即註冊
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;

import "../styles/login.css";

function Login() {
  return (
    <div className="login-page">
      <div className="login-panel">
        <h2>لاگ ان</h2>
        <p>خپلې حساب ته د ننوتلو لپاره اړین معلومات دننه کړئ.</p>
        <form className="login-form">
          <label>
            ایمیل
            <input type="email" className="login-input" placeholder="example@gmail.com" />
          </label>
          <label>
            پسورډ
            <input type="password" className="login-input" placeholder=" پسورډ" />
          </label>
          <div className="login-action">
            <button type="submit" className="login-button">ننوتل</button>
            <span className="login-help">پسورډ مو هیره شوې؟</span>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Login;

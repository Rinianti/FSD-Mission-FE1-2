import InputGroup from "./InputGroup";
import './AuthForm.css'


export default function AuthForm({ mode = "register" }) {
  const isRegister = mode === "register";

  return (
    <div className={`auth-page ${isRegister ? "register-bg" : "login-bg"}`}>
    <div className="form-container">    
      <img src="/images/Logo.png" className="logo" />
    <span id="bottom">
      <h2>{isRegister ? "Daftar" : "Masuk"}</h2>
      <p id="p1">{isRegister ? "Selamat datang!" : "Selamat datang kembali!"}</p>
</span>
      <form>
        <div id="bottom">
        <InputGroup
          label="Username"
          type="text"
          placeholder="Masukkan username"
          id="username"
        />
        <InputGroup
          label="Kata Sandi"
          type="password"
          placeholder="Masukkan kata sandi"
          id="password1"
        />

        {isRegister && (
          <InputGroup
            label="Konfirmasi Kata Sandi"
            type="password"
            placeholder="Masukkan kata sandi"
            id="password2"
          />
        )}

        <p className="login-link">
          {isRegister ? "Sudah punya akun?" : "Belum punya akun?"}{" "}
          <a id="a2"href={isRegister ? "/login" : "/register"}>
            {isRegister ? "Masuk" : "Daftar"}
          <a id="a1" href= "Lupa kata sandi?"> Lupa kata sandi?</a>
          </a>
        </p>

        <button id="masuk" type="submit" className="btn-daftar">
          {isRegister ? "Daftar" : "Masuk"}
        </button>

        <p id="p2" className="divider">Atau</p>

        <button type="button" className="btn-google">
          <img
            src="/images/Logo_google.png"
          />
          {isRegister ? "Daftar dengan Google" : "Masuk dengan Google"}
        </button>
        </div>
      </form>
    </div>
    </div>
  );
}

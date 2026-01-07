import "../../styles/login.css";

const LoginPage = () => {
  return (
    <div className="pro-container">
      <div className="pro-card">
        <div className="pro-column login-col">
          <div className="header-text">
            <h2>Bienvenido</h2>
            <p className="subtext">Inicia sesión con tu correo y contraseña.</p>
          </div>

          <form>
            <div className="form-group">
              <label>Correo electrónico</label>
              <input
                type="email"
                className="pro-input"
                placeholder="nombre@empresa.com"
              />
            </div>

            <div className="form-group">
              <label>Contraseña</label>
              <input
                type="password"
                className="pro-input"
                placeholder="••••••••"
              />
            </div>

            <div className="actions">
              <a href="#" className="forgot-pass">
                ¿Olvidaste tu contraseña?
              </a>
            </div>

            <button type="submit" className="pro-btn primary-btn">
              Iniciar Sesión
            </button>
          </form>
        </div>

        <div className="vertical-divider"></div>

        <div className="pro-column register-col">
          <div className="header-text">
            <h2>Registro</h2>
            <p className="subtext">¿No tienes cuenta? Crea una nueva.</p>
          </div>

          <form>
            <div className="form-group">
              <label>Nombre completo</label>
              <input
                type="text"
                className="pro-input"
                placeholder="Juan Pérez"
              />
            </div>
            <div className="form-group">
              <label>Correo electrónico</label>
              <input
                type="email"
                className="pro-input"
                placeholder="nombre@empresa.com"
              />
            </div>
            <div className="form-group">
              <label>Contraseña</label>
              <input
                type="password"
                className="pro-input"
                placeholder="Crear contraseña"
              />
            </div>

            <button type="submit" className="pro-btn secondary-btn">
              Crear Cuenta
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;

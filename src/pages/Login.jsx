function Login() {
  return (
    <div className="container">
      <section className="hero">
        <h1>Ingresá a tu cuenta</h1>
        <p>
          Accedé a Pixel Gear con tu email y contraseña para continuar.
        </p>
      </section>

      <form className="form">
        <input type="email" placeholder="Email" />
        <input type="password" placeholder="Contraseña" />
        <button type="submit">Ingresar</button>
      </form>

      <div className="footer">
        <p>Pixel Gear | Inicio de sesión</p>
      </div>
    </div>
  );
}

export default Login;
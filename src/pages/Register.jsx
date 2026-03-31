function Register() {
  return (
    <div className="container">
      <section className="hero">
        <h1>Creá tu cuenta</h1>
        <p>
          Registrate para acceder a una mejor experiencia dentro de Pixel Gear.
        </p>
      </section>

      <form className="form">
        <input type="text" placeholder="Nombre" />
        <input type="text" placeholder="Apellido" />
        <input type="email" placeholder="Email" />
        <input type="password" placeholder="Contraseña" />
        <input type="password" placeholder="Repetir contraseña" />
        <button type="submit">Registrarse</button>
      </form>

      <div className="footer">
        <p>Pixel Gear | Registro de usuarios</p>
      </div>
    </div>
  );
}

export default Register;
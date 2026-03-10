import { useState } from "react";
import Dashboard from "./Dashboard";

const initialLogin = { email: "", password: "" };
const initialSignup = { fullName: "", email: "", password: "", confirmPassword: "" };

function App() {
  const [activeTab, setActiveTab] = useState("login");
  const [loginData, setLoginData] = useState(initialLogin);
  const [signupData, setSignupData] = useState(initialSignup);
  const [loginFeedback, setLoginFeedback] = useState({ text: "", type: "" });
  const [signupFeedback, setSignupFeedback] = useState({ text: "", type: "" });
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLoginSubmit = (event) => {
    event.preventDefault();

    if (!loginData.email.trim() || !loginData.password.trim()) {
      setLoginFeedback({ text: "Veuillez renseigner email et mot de passe.", type: "error" });
      return;
    }

    // in a real app you'd authenticate here; demo simply flips state
    setLoginFeedback({ text: "Connexion validée (mode demo).", type: "success" });
    setIsLoggedIn(true);
  };

  const handleSignupSubmit = (event) => {
    event.preventDefault();

    if (!signupData.fullName.trim() || !signupData.email.trim() || !signupData.password || !signupData.confirmPassword) {
      setSignupFeedback({ text: "Tous les champs sont obligatoires.", type: "error" });
      return;
    }

    if (signupData.password.length < 6) {
      setSignupFeedback({ text: "Le mot de passe doit contenir au moins 6 caracteres.", type: "error" });
      return;
    }

    if (signupData.password !== signupData.confirmPassword) {
      setSignupFeedback({ text: "Les mots de passe ne correspondent pas.", type: "error" });
      return;
    }

    setSignupFeedback({ text: "Compte cree avec succes (mode demo).", type: "success" });
    setSignupData(initialSignup);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setLoginData(initialLogin);
    setActiveTab("login");
    setLoginFeedback({ text: "", type: "" });
  };

  if (isLoggedIn) {
    return <Dashboard onLogout={handleLogout} />;
  }

  return (
    <main className="auth-shell">
      <section className="brand-panel">
        <div className="brand-overlay" />
        <div className="brand-content">
          <p className="brand-tag">Todo Maison</p>
          <h1>
            Organise tes journees
            <br />
            avec elegance
          </h1>
          <p className="brand-text">Une interface inspiree de l'univers Maelys Deco: sobre, chic, chaleureuse.</p>
        </div>
        <div className="shape shape-one" aria-hidden="true" />
        <div className="shape shape-two" aria-hidden="true" />
      </section>

      <section className="form-panel" aria-label="Authentification">
        <div className="panel-head">
          <h2>Bienvenue</h2>
          <p>Connecte-toi ou cree ton compte pour acceder a ton espace Todo.</p>
        </div>

        <div className="switch" role="tablist" aria-label="Choix du formulaire">
          <button
            className={`switch-btn ${activeTab === "login" ? "is-active" : ""}`}
            role="tab"
            aria-selected={activeTab === "login"}
            aria-controls="login-form"
            id="tab-login"
            onClick={() => setActiveTab("login")}
            type="button"
          >
            Connexion
          </button>
          <button
            className={`switch-btn ${activeTab === "signup" ? "is-active" : ""}`}
            role="tab"
            aria-selected={activeTab === "signup"}
            aria-controls="signup-form"
            id="tab-signup"
            onClick={() => setActiveTab("signup")}
            type="button"
          >
            Creer un compte
          </button>
        </div>

        <form id="login-form" className={`auth-form ${activeTab === "login" ? "is-visible" : ""}`} onSubmit={handleLoginSubmit} noValidate>
          <label htmlFor="login-email">Email</label>
          <input
            id="login-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="exemple@email.com"
            required
            value={loginData.email}
            onChange={(event) => setLoginData((current) => ({ ...current, email: event.target.value }))}
          />

          <label htmlFor="login-password">Mot de passe</label>
          <input
            id="login-password"
            name="password"
            type="password"
            autoComplete="current-password"
            placeholder="Votre mot de passe"
            required
            minLength={6}
            value={loginData.password}
            onChange={(event) => setLoginData((current) => ({ ...current, password: event.target.value }))}
          />

          <button type="submit" className="primary-btn">Se connecter</button>
          <p className={`form-feedback ${loginFeedback.type === "error" ? "is-error" : ""} ${loginFeedback.type === "success" ? "is-success" : ""}`} aria-live="polite">
            {loginFeedback.text}
          </p>
        </form>

        <form id="signup-form" className={`auth-form ${activeTab === "signup" ? "is-visible" : ""}`} onSubmit={handleSignupSubmit} noValidate>
          <label htmlFor="signup-name">Nom complet</label>
          <input
            id="signup-name"
            name="fullname"
            type="text"
            autoComplete="name"
            placeholder="Votre nom complet"
            required
            minLength={3}
            value={signupData.fullName}
            onChange={(event) => setSignupData((current) => ({ ...current, fullName: event.target.value }))}
          />

          <label htmlFor="signup-email">Email</label>
          <input
            id="signup-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="exemple@email.com"
            required
            value={signupData.email}
            onChange={(event) => setSignupData((current) => ({ ...current, email: event.target.value }))}
          />

          <label htmlFor="signup-password">Mot de passe</label>
          <input
            id="signup-password"
            name="password"
            type="password"
            autoComplete="new-password"
            placeholder="6 caracteres minimum"
            required
            minLength={6}
            value={signupData.password}
            onChange={(event) => setSignupData((current) => ({ ...current, password: event.target.value }))}
          />

          <label htmlFor="signup-confirm-password">Confirmer le mot de passe</label>
          <input
            id="signup-confirm-password"
            name="confirmPassword"
            type="password"
            autoComplete="new-password"
            placeholder="Confirmez le mot de passe"
            required
            minLength={6}
            value={signupData.confirmPassword}
            onChange={(event) => setSignupData((current) => ({ ...current, confirmPassword: event.target.value }))}
          />

          <button type="submit" className="primary-btn">Creer mon compte</button>
          <p className={`form-feedback ${signupFeedback.type === "error" ? "is-error" : ""} ${signupFeedback.type === "success" ? "is-success" : ""}`} aria-live="polite">
            {signupFeedback.text}
          </p>
        </form>
      </section>
    </main>
  );
}

export default App;

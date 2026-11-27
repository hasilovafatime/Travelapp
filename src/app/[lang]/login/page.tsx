"use client";
import React, { useState, useEffect, useRef } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { supabase } from "../../../supabaseClient";
import Breadcrump from "../../../components/Breadcrump";
import azDict from "../../dictionaries/az.json";
import enDict from "../../dictionaries/en.json";
import "../../../assets/sass/login.scss";

const ADMIN_EMAIL = "hasilovafatime@gmail.com";

export default function LoginPage() {
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [checking, setChecking] = useState(true);
  const [redirecting, setRedirecting] = useState(false);

  const params = useParams();
  const lang = String(params?.locale || params?.lang || "en");
  const dict = lang === "az" ? azDict : enDict;

  const router = useRouter();
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const isAdmin = Boolean(
    userEmail && userEmail.toLowerCase() === ADMIN_EMAIL.toLowerCase()
  );

  useEffect(() => {
    let active = true;

    supabase.auth.getSession().then(({ data }) => {
      if (!active) return;
      setUserEmail(data.session?.user?.email ?? null);
      setChecking(false);
    });

    return () => {
      active = false;
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  const switchMode = (register: boolean) => {
    setError("");
    setSuccess("");
    setIsRegister(register);
  };

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    const { data, error: loginError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    setLoading(false);

    if (loginError) {
      setError(loginError.message);
      return;
    }

    const loggedInEmail = data.user?.email ?? email;
    const isAdminUser =
      loggedInEmail.toLowerCase() === ADMIN_EMAIL.toLowerCase();

    setUserEmail(loggedInEmail);
    setRedirecting(true);

    const targetPath = isAdminUser ? `/${lang}/dashboard` : `/${lang}/tour`;
    timer.current = setTimeout(() => {
      router.push(targetPath);
    }, 2000);
  };

  const handleRegister = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    const { data, error: signUpError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: name },
      },
    });

    setLoading(false);

    if (signUpError) {
      setError(signUpError.message);
      return;
    }

    if (data.session) {
      setUserEmail(data.user?.email ?? email);
      setRedirecting(true);
      timer.current = setTimeout(() => {
        router.push(`/${lang}/tour`);
      }, 2000);
    } else {
      setSuccess(dict.login.registerSuccess);
      setPassword("");
      timer.current = setTimeout(() => {
        switchMode(false);
      }, 2000);
    }
  };

  const handleLogout = async () => {
    if (timer.current) clearTimeout(timer.current);
    setRedirecting(false);
    setError("");
    setSuccess("");
    await supabase.auth.signOut();
    setUserEmail(null);
    setPassword("");
    setIsRegister(false);
  };

  return (
    <div>
      <Breadcrump
        title={
          userEmail
            ? dict.login.welcomeTitle
            : isRegister
            ? dict.login.registerTitle
            : dict.login.title
        }
      />

      <div className="logincon">
        {checking ? null : userEmail ? (
          <div className="welcomecard">
            <div className="checkwrap">
              <svg viewBox="0 0 52 52">
                <circle className="checkcircle" cx="26" cy="26" r="24" />
                <path className="checkmark" d="M14 27l8 8 16-17" />
              </svg>
            </div>
            <h2 className="logintitle">{dict.login.welcomeTitle}</h2>
            <p className="welcomemail">{userEmail}</p>
            <p className="welcometext">
              {redirecting
                ? isAdmin
                  ? dict.login.redirectingAdmin
                  : dict.login.redirectingTours
                : dict.login.loggedInText}
            </p>
            <div className="welcomebtns">
              {isAdmin && (
                <Link href={`/${lang}/dashboard`} className="btn">
                  {dict.login.adminPanel}
                </Link>
              )}
              <Link
                href={`/${lang}/tour`}
                className={isAdmin ? "btn outline" : "btn"}
              >
                {dict.login.viewTours}
              </Link>
              <button
                type="button"
                className="btn outline"
                onClick={handleLogout}
              >
                {dict.login.logout}
              </button>
            </div>
          </div>
        ) : (
          <div className="authbox">
            <div className="slider-window">
              <div
                className={`slider-track ${isRegister ? "slide-right" : ""}`}
              >
                <div className="panel">
                  <h2 className="logintitle">{dict.login.title}</h2>
                  {error && !isRegister && <p className="error">{error}</p>}
                  <form onSubmit={handleLogin} className="form">
                    <input
                      className="input"
                      type="email"
                      placeholder={dict.login.emailPlaceholder}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                    <input
                      className="input"
                      type="password"
                      placeholder={dict.login.passwordPlaceholder}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                    <button className="btn" type="submit" disabled={loading}>
                      {loading && !isRegister ? (
                        <span className="spinner" />
                      ) : (
                        dict.login.title
                      )}
                    </button>
                  </form>
                  <p className="switchText">
                    {dict.login.noAccount}{" "}
                    <button
                      type="button"
                      className="link"
                      onClick={() => switchMode(true)}
                    >
                      {dict.login.registerTitle}
                    </button>
                  </p>
                </div>

                <div className="panel">
                  <h2 className="logintitle">{dict.login.registerTitle}</h2>
                  {error && isRegister && <p className="error">{error}</p>}
                  {success && <p className="successmsg">{success}</p>}
                  <form onSubmit={handleRegister} className="form">
                    <input
                      className="input"
                      type="text"
                      placeholder={dict.login.fullNamePlaceholder}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                    />
                    <input
                      className="input"
                      type="email"
                      placeholder={dict.login.emailPlaceholder}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                    <input
                      className="input"
                      type="password"
                      placeholder={dict.login.passwordPlaceholder}
                      minLength={6}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                    <button className="btn" type="submit" disabled={loading}>
                      {loading && isRegister ? (
                        <span className="spinner" />
                      ) : (
                        dict.login.registerTitle
                      )}
                    </button>
                  </form>
                  <p className="switchText">
                    {dict.login.acco}{" "}
                    <button
                      type="button"
                      className="link"
                      onClick={() => switchMode(false)}
                    >
                      {dict.login.title}
                    </button>
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { IndianRupee, Mail, ArrowLeft, CheckCircle2, KeyRound } from "lucide-react";

const ForgotPassword = () => {
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [sent, setSent] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setError("");
        if (!email.trim()) { setError("Email is required"); return; }
        if (!/\S+@\S+\.\S+/.test(email)) { setError("Please enter a valid email address"); return; }
        setIsLoading(true);
        setTimeout(() => { setIsLoading(false); setSent(true); }, 1500);
    };

    return (
        <div className="login-page-bg">
            <div className="login-card" style={{ maxWidth: 820, minHeight: 460 }}>

                {/* Left: Form */}
                <div className="login-form-panel">
                    <div className="login-logo">
                        <span className="login-logo-icon"><IndianRupee size={22} /></span>
                        <span className="login-logo-text">ExpenseIQ</span>
                    </div>

                    {!sent ? (
                        <>
                            <div className="fp-icon-wrap">
                                <KeyRound size={32} color="#3b5bdb" />
                            </div>
                            <h1 className="login-title" style={{ fontSize: "1.7rem", marginBottom: 8 }}>Forgot Password?</h1>
                            <p style={{ fontSize: "0.85rem", color: "#777", marginBottom: 24, lineHeight: 1.5 }}>
                                No worries! Enter your email and we'll send you a link to reset your password.
                            </p>

                            <form onSubmit={handleSubmit} className="login-form" noValidate>
                                <div className="login-field">
                                    <label htmlFor="fp-email" className="login-label">Email Address</label>
                                    <div className="login-input-wrapper">
                                        <input
                                            id="fp-email"
                                            type="email"
                                            className={`login-input${error ? " input-error" : ""}`}
                                            placeholder="you@example.com"
                                            value={email}
                                            onChange={(e) => { setEmail(e.target.value); setError(""); }}
                                            autoComplete="email"
                                            style={{ paddingLeft: 40 }}
                                        />
                                        <Mail size={16} className="fp-input-icon" />
                                    </div>
                                    {error && <span className="field-error">{error}</span>}
                                </div>

                                <button id="fp-submit" type="submit"
                                    className={`login-btn${isLoading ? " loading" : ""}`} disabled={isLoading}>
                                    {isLoading ? <span className="login-spinner" /> : "Send Reset Link"}
                                </button>
                            </form>

                            <button type="button" className="fp-back-btn" onClick={() => navigate("/login")}>
                                <ArrowLeft size={15} /> Back to Login
                            </button>
                        </>
                    ) : (
                        <div className="fp-success">
                            <div className="fp-success-icon">
                                <CheckCircle2 size={52} color="#2f9e44" />
                            </div>
                            <h2 className="fp-success-title">Check Your Email</h2>
                            <p className="fp-success-msg">
                                We've sent a password reset link to <br />
                                <strong>{email}</strong>
                            </p>
                            <p className="fp-success-note">
                                Didn't receive it? Check your spam folder or{" "}
                                <button type="button" className="signup-link"
                                    onClick={() => { setSent(false); setEmail(""); }}>
                                    try again
                                </button>.
                            </p>
                            <button type="button" className="login-btn" style={{ marginTop: 20 }}
                                onClick={() => navigate("/login")}>
                                <ArrowLeft size={15} style={{ marginRight: 6 }} /> Back to Login
                            </button>
                        </div>
                    )}
                </div>

                {/* Right: Illustration */}
                <div className="login-illustration-panel">
                    <div className="illustration-graphic" style={{ height: 170 }}>
                        {/* Lock icon art */}
                        <div className="fp-lock-art">
                            <div className="lock-shackle" />
                            <div className="lock-body">
                                <KeyRound size={28} color="#3b5bdb" />
                            </div>
                        </div>
                        <div className="float-badge top-right"><Mail size={18} /></div>
                        <div className="float-plus one">+</div>
                        <div className="float-plus two">✓</div>
                    </div>

                    <h2 className="illustration-title">Secure Reset Process</h2>
                    <p className="illustration-desc">
                        We'll send a secure one-time link to your registered email address. The link expires in 15 minutes for your safety.
                    </p>

                    <div className="fp-steps">
                        {[
                            { icon: "1", text: "Enter your email" },
                            { icon: "2", text: "Check your inbox" },
                            { icon: "3", text: "Click the reset link" },
                            { icon: "4", text: "Set a new password" },
                        ].map((step) => (
                            <div key={step.icon} className="fp-step">
                                <span className="fp-step-num">{step.icon}</span>
                                <span className="fp-step-text">{step.text}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ForgotPassword;

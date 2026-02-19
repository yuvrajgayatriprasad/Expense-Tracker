import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff, IndianRupee, UserPlus, ShieldCheck, TrendingUp } from "lucide-react";

const SignUp = () => {
    const navigate = useNavigate();
    const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);
    const [agreed, setAgreed] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [errors, setErrors] = useState({});
    const [success, setSuccess] = useState(false);

    const validate = () => {
        const e = {};
        if (!form.name.trim()) e.name = "Full name is required";
        if (!form.email.trim()) e.email = "Email is required";
        else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = "Enter a valid email";
        if (!form.password) e.password = "Password is required";
        else if (form.password.length < 6) e.password = "Minimum 6 characters";
        if (!form.confirm) e.confirm = "Please confirm your password";
        else if (form.confirm !== form.password) e.confirm = "Passwords do not match";
        if (!agreed) e.agreed = "You must agree to the terms";
        return e;
    };

    const handleChange = (field) => (e) => {
        setForm((prev) => ({ ...prev, [field]: e.target.value }));
        setErrors((prev) => ({ ...prev, [field]: "" }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const errs = validate();
        if (Object.keys(errs).length > 0) { setErrors(errs); return; }
        setIsLoading(true);
        setTimeout(() => {
            setIsLoading(false);
            setSuccess(true);
            setTimeout(() => navigate("/login"), 2000);
        }, 1200);
    };

    const strengthScore = () => {
        let s = 0;
        if (form.password.length >= 6) s++;
        if (/[A-Z]/.test(form.password)) s++;
        if (/[0-9]/.test(form.password)) s++;
        if (/[^A-Za-z0-9]/.test(form.password)) s++;
        return s;
    };
    const strength = strengthScore();
    const strengthLabel = ["", "Weak", "Fair", "Good", "Strong"][strength];
    const strengthColor = ["", "#e03131", "#f59f00", "#2f9e44", "#1971c2"][strength];

    return (
        <div className="login-page-bg">
            <div className="login-card" style={{ maxWidth: 920 }}>

                {/* Left: Form */}
                <div className="login-form-panel" style={{ padding: "36px 40px" }}>
                    <div className="login-logo">
                        <span className="login-logo-icon"><IndianRupee size={22} /></span>
                        <span className="login-logo-text">ExpenseIQ</span>
                    </div>

                    <h1 className="login-title" style={{ fontSize: "1.7rem", marginBottom: 20 }}>
                        {success ? "🎉 Account Created!" : "Create Account"}
                    </h1>

                    {success ? (
                        <div className="signup-success">
                            <ShieldCheck size={48} color="#2f9e44" />
                            <p>Your account has been created successfully!</p>
                            <p className="signup-success-sub">Redirecting you to login...</p>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="login-form" noValidate>

                            {/* Full Name */}
                            <div className="login-field">
                                <label htmlFor="signup-name" className="login-label">Full Name</label>
                                <input
                                    id="signup-name"
                                    type="text"
                                    className={`login-input${errors.name ? " input-error" : ""}`}
                                    placeholder="Yuvraj Prasad"
                                    value={form.name}
                                    onChange={handleChange("name")}
                                    autoComplete="name"
                                />
                                {errors.name && <span className="field-error">{errors.name}</span>}
                            </div>

                            {/* Email */}
                            <div className="login-field">
                                <label htmlFor="signup-email" className="login-label">Email</label>
                                <input
                                    id="signup-email"
                                    type="email"
                                    className={`login-input${errors.email ? " input-error" : ""}`}
                                    placeholder="you@example.com"
                                    value={form.email}
                                    onChange={handleChange("email")}
                                    autoComplete="email"
                                />
                                {errors.email && <span className="field-error">{errors.email}</span>}
                            </div>

                            {/* Password */}
                            <div className="login-field">
                                <label htmlFor="signup-password" className="login-label">Password</label>
                                <div className="login-input-wrapper">
                                    <input
                                        id="signup-password"
                                        type={showPassword ? "text" : "password"}
                                        className={`login-input${errors.password ? " input-error" : ""}`}
                                        placeholder="Min. 6 characters"
                                        value={form.password}
                                        onChange={handleChange("password")}
                                        autoComplete="new-password"
                                    />
                                    <button type="button" className="password-toggle" onClick={() => setShowPassword(!showPassword)}>
                                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                    </button>
                                </div>
                                {form.password && (
                                    <div className="strength-bar-wrap">
                                        <div className="strength-bar">
                                            {[1, 2, 3, 4].map((i) => (
                                                <div key={i} className="strength-segment"
                                                    style={{ background: i <= strength ? strengthColor : "#e9ecef" }} />
                                            ))}
                                        </div>
                                        <span className="strength-label" style={{ color: strengthColor }}>{strengthLabel}</span>
                                    </div>
                                )}
                                {errors.password && <span className="field-error">{errors.password}</span>}
                            </div>

                            {/* Confirm Password */}
                            <div className="login-field">
                                <label htmlFor="signup-confirm" className="login-label">Confirm Password</label>
                                <div className="login-input-wrapper">
                                    <input
                                        id="signup-confirm"
                                        type={showConfirm ? "text" : "password"}
                                        className={`login-input${errors.confirm ? " input-error" : ""}`}
                                        placeholder="Re-enter your password"
                                        value={form.confirm}
                                        onChange={handleChange("confirm")}
                                        autoComplete="new-password"
                                    />
                                    <button type="button" className="password-toggle" onClick={() => setShowConfirm(!showConfirm)}>
                                        {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
                                    </button>
                                </div>
                                {errors.confirm && <span className="field-error">{errors.confirm}</span>}
                            </div>

                            {/* Terms */}
                            <label className="remember-me" style={{ alignItems: "flex-start" }}>
                                <input type="checkbox" id="agree-terms" checked={agreed}
                                    onChange={(e) => { setAgreed(e.target.checked); setErrors((p) => ({ ...p, agreed: "" })); }} />
                                <span className="remember-me-text">
                                    I agree to the <button type="button" className="signup-link" style={{ fontSize: "0.82rem" }}>Terms of Service</button> and{" "}
                                    <button type="button" className="signup-link" style={{ fontSize: "0.82rem" }}>Privacy Policy</button>
                                </span>
                            </label>
                            {errors.agreed && <span className="field-error">{errors.agreed}</span>}

                            <button id="signup-submit" type="submit"
                                className={`login-btn${isLoading ? " loading" : ""}`} disabled={isLoading}>
                                {isLoading ? <span className="login-spinner" /> : <>
                                    <UserPlus size={16} style={{ marginRight: 6 }} /> Create Account
                                </>}
                            </button>
                        </form>
                    )}

                    <p className="login-signup-text" style={{ marginTop: 16 }}>
                        Already have an account?{" "}
                        <button type="button" className="signup-link" onClick={() => navigate("/login")}>Login</button>
                    </p>
                </div>

                {/* Right: Illustration */}
                <div className="login-illustration-panel">
                    <div className="illustration-graphic" style={{ height: 180 }}>
                        <div className="dash-mockup">
                            <div className="dash-topbar">
                                <div className="dash-dot red" /><div className="dash-dot yellow" /><div className="dash-dot green" />
                                <div className="dash-search" />
                            </div>
                            <div className="dash-body">
                                <div className="dash-checklist">
                                    <div className="dash-line long" /><div className="dash-line medium" /><div className="dash-line short" />
                                </div>
                                <div className="dash-charts">
                                    <div className="mini-bar-chart">
                                        <div className="bar h-8" /><div className="bar h-12" /><div className="bar h-6" /><div className="bar h-14" />
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="float-badge top-right"><TrendingUp size={18} /></div>
                        <div className="float-badge bottom-left"><ShieldCheck size={18} /></div>
                        <div className="float-plus one">+</div>
                    </div>

                    <h2 className="illustration-title">Start Saving Smarter</h2>
                    <p className="illustration-desc">
                        Join thousands of users tracking their expenses, setting budgets, and achieving their financial goals with ExpenseIQ.
                    </p>

                    <div className="signup-features">
                        {["Track unlimited expenses", "Smart budget alerts", "Visual spending charts", "Export to CSV"].map((f) => (
                            <div key={f} className="signup-feature-item">
                                <ShieldCheck size={14} color="#3b5bdb" />
                                <span>{f}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SignUp;

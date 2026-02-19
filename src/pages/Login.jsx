import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff, IndianRupee, BarChart2, PieChart, TrendingUp, CheckSquare } from "lucide-react";

const Login = () => {
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [rememberMe, setRememberMe] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");

    const handleLogin = (e) => {
        e.preventDefault();
        setError("");
        if (!email || !password) {
            setError("Please fill in all fields.");
            return;
        }
        setIsLoading(true);
        setTimeout(() => {
            setIsLoading(false);
            navigate("/");
        }, 1000);
    };

    return (
        <div className="login-page-bg">
            <div className="login-card">
                {/* Left: Form */}
                <div className="login-form-panel">
                    <div className="login-logo">
                        <span className="login-logo-icon">
                            <IndianRupee size={22} />
                        </span>
                        <span className="login-logo-text">ExpenseIQ</span>
                    </div>

                    <h1 className="login-title">Login</h1>

                    <form onSubmit={handleLogin} className="login-form" noValidate>
                        <div className="login-field">
                            <label htmlFor="login-email" className="login-label">
                                Username or email
                            </label>
                            <input
                                id="login-email"
                                type="email"
                                className="login-input"
                                placeholder="you@example.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                autoComplete="email"
                            />
                        </div>

                        <div className="login-field">
                            <div className="login-label-row">
                                <label htmlFor="login-password" className="login-label">
                                    Password
                                </label>
                                <button type="button" className="forgot-link" onClick={() => navigate("/forgot-password")}>
                                    Forgot password?
                                </button>
                            </div>
                            <div className="login-input-wrapper">
                                <input
                                    id="login-password"
                                    type={showPassword ? "text" : "password"}
                                    className="login-input"
                                    placeholder="••••••••"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    autoComplete="current-password"
                                />
                                <button
                                    type="button"
                                    className="password-toggle"
                                    onClick={() => setShowPassword(!showPassword)}
                                    aria-label="Toggle password visibility"
                                >
                                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                        </div>

                        <label className="remember-me">
                            <input
                                type="checkbox"
                                id="remember-me"
                                checked={rememberMe}
                                onChange={(e) => setRememberMe(e.target.checked)}
                            />
                            <span className="remember-me-text">Remember me</span>
                        </label>

                        {error && <p className="login-error">{error}</p>}

                        <button
                            id="login-submit"
                            type="submit"
                            className={`login-btn${isLoading ? " loading" : ""}`}
                            disabled={isLoading}
                        >
                            {isLoading ? <span className="login-spinner" /> : "Login"}
                        </button>
                    </form>

                    <p className="login-signup-text">
                        Don't have an account?{" "}
                        <button type="button" className="signup-link" onClick={() => navigate("/signup")}>
                            Sign up
                        </button>
                    </p>
                </div>

                {/* Right: Illustration Panel */}
                <div className="login-illustration-panel">
                    <div className="illustration-graphic">
                        <div className="dash-mockup">
                            <div className="dash-topbar">
                                <div className="dash-dot red" />
                                <div className="dash-dot yellow" />
                                <div className="dash-dot green" />
                                <div className="dash-search" />
                            </div>
                            <div className="dash-body">
                                <div className="dash-checklist">
                                    <CheckSquare size={14} className="check-icon" />
                                    <div className="dash-line long" />
                                    <CheckSquare size={14} className="check-icon" />
                                    <div className="dash-line medium" />
                                    <CheckSquare size={14} className="check-icon" />
                                    <div className="dash-line short" />
                                </div>
                                <div className="dash-charts">
                                    <div className="mini-bar-chart">
                                        <div className="bar h-8" />
                                        <div className="bar h-12" />
                                        <div className="bar h-6" />
                                        <div className="bar h-14" />
                                        <div className="bar h-10" />
                                    </div>
                                    <PieChart size={40} className="pie-icon" />
                                </div>
                            </div>
                        </div>
                        <div className="float-badge top-right">
                            <BarChart2 size={20} />
                        </div>
                        <div className="float-badge bottom-left">
                            <TrendingUp size={20} />
                        </div>
                        <div className="float-plus one">+</div>
                        <div className="float-plus two">+</div>
                        <div className="hand-bulb">
                            <div className="bulb">💡</div>
                            <div className="hand-sleeve" />
                        </div>
                    </div>

                    <h2 className="illustration-title">Track Your Expenses</h2>
                    <p className="illustration-desc">
                        Smart insights to manage your finances, set budgets, and take
                        control of your spending — all in one place.
                    </p>

                    <div className="carousel-dots">
                        <span className="dot active" />
                        <span className="dot" />
                        <span className="dot" />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;

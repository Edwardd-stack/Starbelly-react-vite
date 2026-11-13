import { useState, type FormEvent } from "react";
import { Dialog, IconButton } from "@mui/material";
import { MdClose } from "react-icons/md";
import { LuUtensils } from "react-icons/lu";
import MemberService from "../../services/MemberService";
import { useGlobals } from "../../hooks/useGlobals";
import { Messages } from "../../../lib/config";
import { sweetErrorHandling, sweetTopSmallSuccessAlert } from "../../../lib/sweetAlert";
import "../../../css/auth.css";

interface AuthenticationModalProps {
  signupOpen: boolean;
  loginOpen: boolean;
  handleSignupClose: () => void;
  handleLoginClose: () => void;
  switchToSignup: () => void;
  switchToLogin: () => void;
}

export default function AuthenticationModal(props: AuthenticationModalProps) {
  const { signupOpen, loginOpen, handleSignupClose, handleLoginClose, switchToSignup, switchToLogin } =
    props;
  const { setAuthMember } = useGlobals();
  const [memberNick, setMemberNick] = useState("");
  const [memberPhone, setMemberPhone] = useState("");
  const [memberPassword, setMemberPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const isSignup = signupOpen;
  const open = signupOpen || loginOpen;

  const handleClose = () => {
    setMemberPassword("");
    if (isSignup) handleSignupClose();
    else handleLoginClose();
  };

  /** HANDLERS **/
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!memberNick || !memberPassword || (isSignup && !memberPhone))
      return sweetErrorHandling(new Error(Messages.error3));

    try {
      setLoading(true);
      const service = new MemberService();
      const member = isSignup
        ? await service.signup({ memberNick, memberPhone, memberPassword })
        : await service.login({ memberNick, memberPassword });

      setAuthMember(member);
      handleClose();
      sweetTopSmallSuccessAlert(isSignup ? "Welcome to Starbelly!" : `Hi, ${member.memberNick}!`);
    } catch (err) {
      sweetErrorHandling(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="md" className="auth-dialog">
      <div className="auth-modal">
        <div className="auth-visual">
          <img src="/img/header-img-1.webp" alt="" />
          <div className="auth-visual-txt">
            <LuUtensils />
            <p>{isSignup ? "Collect points with every order" : "Good to see you again"}</p>
          </div>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <IconButton className="auth-close" onClick={handleClose} aria-label="Close">
            <MdClose />
          </IconButton>
          <span className="auth-kicker">{isSignup ? "Join us" : "Welcome back"}</span>
          <h2>{isSignup ? "Create account" : "Login"}</h2>

          <label>
            <span>Nickname</span>
            <input
              value={memberNick}
              onChange={(e) => setMemberNick(e.target.value)}
              autoComplete="username"
            />
          </label>
          {isSignup && (
            <label>
              <span>Phone</span>
              <input
                value={memberPhone}
                onChange={(e) => setMemberPhone(e.target.value)}
                placeholder="010-1234-5678"
                autoComplete="tel"
              />
            </label>
          )}
          <label>
            <span>Password</span>
            <input
              type="password"
              value={memberPassword}
              onChange={(e) => setMemberPassword(e.target.value)}
              autoComplete={isSignup ? "new-password" : "current-password"}
            />
          </label>

          <button type="submit" className="auth-submit" disabled={loading}>
            {loading ? "..." : isSignup ? "Sign up" : "Login"}
          </button>

          <p className="auth-switch">
            {isSignup ? "Already a member?" : "New here?"}{" "}
            <button type="button" onClick={isSignup ? switchToLogin : switchToSignup}>
              {isSignup ? "Login" : "Create account"}
            </button>
          </p>
        </form>
      </div>
    </Dialog>
  );
}

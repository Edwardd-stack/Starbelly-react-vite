import { useState, type FormEvent } from "react";
import { useTranslation } from "react-i18next";
import { Dialog, IconButton } from "@mui/material";
import { MdClose } from "react-icons/md";
import { Link } from "react-router-dom";
import { LuUtensils } from "react-icons/lu";
import { IoHeart } from "react-icons/io5";
import MemberService from "../../services/MemberService";
import { useGlobals } from "../../hooks/useGlobals";
import { Messages } from "../../../lib/config";
import { sweetErrorHandling, sweetTopSmallSuccessAlert } from "../../../lib/sweetAlert";
import "../../../css/auth.css";

interface AuthenticationModalProps {
  signupOpen: boolean;
  loginOpen: boolean;
  notice?: string;
  handleSignupClose: () => void;
  handleLoginClose: () => void;
  switchToSignup: () => void;
  switchToLogin: () => void;
}

export default function AuthenticationModal(props: AuthenticationModalProps) {
  const { signupOpen, loginOpen, notice, handleSignupClose, handleLoginClose, switchToSignup, switchToLogin } =
    props;
  const { setAuthMember } = useGlobals();
  const { t } = useTranslation();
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
      sweetTopSmallSuccessAlert(
        isSignup ? t("auth.welcome") : t("auth.hello", { nick: member.memberNick }),
      );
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
            <p>{isSignup ? t("auth.visualSignup") : t("auth.visualLogin")}</p>
          </div>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <IconButton className="auth-close" onClick={handleClose} aria-label="Close">
            <MdClose />
          </IconButton>
          <span className="auth-kicker">{isSignup ? t("auth.joinUs") : t("auth.welcomeBack")}</span>
          <h2>{isSignup ? t("auth.create") : t("auth.login")}</h2>
          {notice && (
            <p className="auth-notice" role="status">
              <IoHeart /> {notice}
            </p>
          )}

          <label>
            <span>{t("auth.nick")}</span>
            <input
              value={memberNick}
              onChange={(e) => setMemberNick(e.target.value)}
              autoComplete="username"
            />
          </label>
          {isSignup && (
            <label>
              <span>{t("auth.phone")}</span>
              <input
                value={memberPhone}
                onChange={(e) => setMemberPhone(e.target.value)}
                placeholder="010-1234-5678"
                autoComplete="tel"
              />
            </label>
          )}
          <label>
            <span>{t("auth.password")}</span>
            <input
              type="password"
              value={memberPassword}
              onChange={(e) => setMemberPassword(e.target.value)}
              autoComplete={isSignup ? "new-password" : "current-password"}
            />
          </label>

          <button type="submit" className="auth-submit" disabled={loading}>
            {loading ? "..." : isSignup ? t("auth.signup") : t("auth.login")}
          </button>

          <p className="auth-switch">
            {isSignup ? t("auth.already") : t("auth.newHere")}{" "}
            <button type="button" onClick={isSignup ? switchToLogin : switchToSignup}>
              {isSignup ? t("auth.login") : t("auth.create")}
            </button>
          </p>
          <p className="auth-switch">
            <Link to="/privacy" className="auth-link" onClick={handleClose}>
              {t("nav.privacy")}
            </Link>
          </p>
        </form>
      </div>
    </Dialog>
  );
}

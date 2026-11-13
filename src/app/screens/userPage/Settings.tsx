import { useState, type ChangeEvent, type FormEvent } from "react";
import { LuCamera, LuSave } from "react-icons/lu";
import MemberService from "../../services/MemberService";
import { useGlobals } from "../../hooks/useGlobals";
import { imageUrl, Messages } from "../../../lib/config";
import type { MemberUpdateInput } from "../../../lib/types/member";
import { sweetErrorHandling, sweetTopSmallSuccessAlert } from "../../../lib/sweetAlert";

const IMAGE_TYPES = ["image/jpeg", "image/jpg", "image/png", "image/webp"];

export default function Settings() {
  const { authMember, setAuthMember } = useGlobals();
  const [input, setInput] = useState<MemberUpdateInput>({
    memberNick: authMember?.memberNick,
    memberPhone: authMember?.memberPhone,
    memberAddress: authMember?.memberAddress ?? "",
    memberDesc: authMember?.memberDesc ?? "",
  });
  const [preview, setPreview] = useState<string>(
    authMember?.memberImage ? imageUrl(authMember.memberImage) : "/icons/default-user.svg",
  );
  const [saving, setSaving] = useState(false);

  /** HANDLERS **/
  const change = (key: keyof MemberUpdateInput) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setInput({ ...input, [key]: e.target.value });

  const changeImage = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!IMAGE_TYPES.includes(file.type)) return sweetErrorHandling(new Error(Messages.error5));
    setInput({ ...input, memberImage: file });
    setPreview(URL.createObjectURL(file));
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!input.memberNick || !input.memberPhone) return sweetErrorHandling(new Error(Messages.error3));
    try {
      setSaving(true);
      const member = await new MemberService().updateMember(input);
      setAuthMember(member);
      sweetTopSmallSuccessAlert("Profile updated");
    } catch (err) {
      sweetErrorHandling(err);
    } finally {
      setSaving(false);
    }
  };

  return (
    <form className="settings-card" onSubmit={submit}>
      <div className="settings-avatar">
        <img src={preview} alt="" />
        <label className="avatar-upload" aria-label="Change photo">
          <LuCamera />
          <input type="file" accept={IMAGE_TYPES.join(",")} onChange={changeImage} hidden />
        </label>
        <p>JPG, PNG or WEBP</p>
      </div>

      <div className="settings-fields">
        <label>
          <span>Nickname</span>
          <input value={input.memberNick ?? ""} onChange={change("memberNick")} />
        </label>
        <label>
          <span>Phone</span>
          <input value={input.memberPhone ?? ""} onChange={change("memberPhone")} />
        </label>
        <label className="wide">
          <span>Address</span>
          <input
            value={input.memberAddress ?? ""}
            onChange={change("memberAddress")}
            placeholder="Delivery address"
          />
        </label>
        <label className="wide">
          <span>About me</span>
          <textarea
            value={input.memberDesc ?? ""}
            onChange={change("memberDesc")}
            placeholder="Favourite dishes, allergies..."
            maxLength={120}
          />
        </label>
        <button type="submit" className="settings-save" disabled={saving}>
          <LuSave /> {saving ? "Saving..." : "Save changes"}
        </button>
      </div>
    </form>
  );
}

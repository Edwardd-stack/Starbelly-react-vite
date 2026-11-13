import TopBar from "./TopBar";
import PageBanner from "../pageBanner";
import type { NavbarProps } from "../../../lib/types/common";

export default function OtherNavbar(props: NavbarProps) {
  return (
    <>
      <TopBar {...props} />
      <PageBanner />
    </>
  );
}

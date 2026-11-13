import axios from "axios";
import { serverApi } from "../../lib/config";
import type {
  LoginInput,
  Member,
  MemberInput,
  MemberUpdateInput,
  PointHistory,
} from "../../lib/types/member";

class MemberService {
  private readonly path: string;

  constructor() {
    this.path = serverApi;
  }

  public async getTopUsers(): Promise<Member[]> {
    const result = await axios.get(`${this.path}/member/top-users`);
    return result.data;
  }

  public async getRestaurant(): Promise<Member> {
    const result = await axios.get(`${this.path}/member/restaurant`);
    return result.data;
  }

  // Token httpOnly cookie'da keladi — JS uni ko'rmaydi, faqat a'zo ma'lumotini saqlaymiz
  public async signup(input: MemberInput): Promise<Member> {
    const result = await axios.post(`${this.path}/member/signup`, input, {
      withCredentials: true,
    });
    const member: Member = result.data.member;
    localStorage.setItem("memberData", JSON.stringify(member));
    return member;
  }

  public async login(input: LoginInput): Promise<Member> {
    const result = await axios.post(`${this.path}/member/login`, input, {
      withCredentials: true,
    });
    const member: Member = result.data.member;
    localStorage.setItem("memberData", JSON.stringify(member));
    return member;
  }

  public async logout(): Promise<void> {
    await axios.post(`${this.path}/member/logout`, {}, { withCredentials: true });
    localStorage.removeItem("memberData");
  }

  // Cookie hali amal qiladimi — server tekshiradi
  public async getMemberDetail(): Promise<Member> {
    const result = await axios.get(`${this.path}/member/detail`, { withCredentials: true });
    return result.data;
  }

  public async updateMember(input: MemberUpdateInput): Promise<Member> {
    const formData = new FormData();
    Object.entries(input).forEach(([key, value]) => {
      if (value !== undefined && value !== "") formData.append(key, value as string | Blob);
    });

    const result = await axios.post(`${this.path}/member/update`, formData, {
      withCredentials: true,
      headers: { "Content-Type": "multipart/form-data" },
    });
    const member: Member = result.data;
    localStorage.setItem("memberData", JSON.stringify(member));
    return member;
  }

  public async getPointHistory(): Promise<PointHistory[]> {
    const result = await axios.get(`${this.path}/member/points`, { withCredentials: true });
    return result.data;
  }
}

export default MemberService;

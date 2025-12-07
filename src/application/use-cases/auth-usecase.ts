
import { BadRequestError } from "@/domain/errors/unauthorize-error";
import { UserRepository } from "@/infrastructure/repositories/user-repository";
import { GenerateResetToken, HashPassword, ValidatePassword } from "@/shared/utils";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";



export class AuthUsecase {
  private repo: UserRepository;

  constructor() {
    this.repo = new UserRepository();
  }

  async register(name: string, email: string, password: string) {
    const exists = await this.repo.findByEmail(email);
    if (exists) throw new Error("Email already exists");

    const hashed = await bcrypt.hash(password, 10);

    const user = await this.repo.createUser({
      name,
      email,
      password: hashed,
    });

    return user;
  }

  async login(email: string, password: string) {
    const user = await this.repo.findByEmail(email);
    if (!user) throw new Error("Invalid credentials");

    const match = await bcrypt.compare(password, user.password);
    if (!match) throw new Error("Invalid credentials");

    const accessToken = jwt.sign(
      { id: user.id },
      process.env.JWT_SECRET!,
      { expiresIn: "15m" }
    );

    const refreshToken = jwt.sign(
      { id: user.id },
      process.env.JWT_REFRESH_SECRET!,
      { expiresIn: "7d" }
    );

    return { accessToken, refreshToken, user };
  }

  async refreshToken(token: string) {
    if (!token) throw new Error("No refresh token");

    let payload: any;
    try {
      payload = jwt.verify(token, process.env.JWT_REFRESH_SECRET!);
    } catch {
      throw new Error("Invalid refresh token");
    }

    const user = await this.repo.findById(payload.id);
    if (!user) throw new Error("User not found");

    const newAccessToken = jwt.sign(
      { id: user.id },
      process.env.JWT_SECRET!,
      { expiresIn: "15m" }
    );

    return { accessToken: newAccessToken };
  }
   
  async requestReset(email: string) {
    const user = await this.repo.findByEmail(email);
    if (!user) throw new Error("Email not found");

    const token = GenerateResetToken();
    const expires = new Date(Date.now() + 1000 * 60 * 15); // 15 menit

    await this.repo.setResetToken(user.id, token, expires);

    // TODO: send email here (SMTP, Resend, Nodemailer, etc.)
    // sendEmail(user.email, token);
    const message = `Karena email service tidak ada, normalnya token ini dikirim ke email dalam bentuk url, diconsole saja. Token Reset : ${token}`
    return {
      message: "Reset token generated",
      resetToken: message, // JANGAN tampilkan di production
    };
  }

  async resetPassword(token: string, newPassword: string) {
    const user = await this.repo.verifyResetToken(token);
    if (!user) throw new BadRequestError("Invalid or expired token");

    ValidatePassword(newPassword);

    const hashed = await HashPassword(newPassword);

    await this.repo.updatePassword(user.id, hashed);

    return { message: "Password updated successfully" };
  }
  
}
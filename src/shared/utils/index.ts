import crypto from "crypto";
import bcrypt from "bcryptjs";
import { BadRequestError } from "@/domain/errors/unauthorize-error";
/**
 * Mengubah string judul menjadi format slug yang bersih dan URL-friendly.
 * * @param title Judul input (string) yang akan dikonversi.
 * @returns String dalam format slug (lowercase, dipisahkan oleh hyphen).
 */
export function CreateSlug(title: string): string {
  // 1. Ubah ke lowercase
  let slug: string = title.toLowerCase();

  // 2. Hapus karakter non-alfanumerik (kecuali huruf a-z, angka 0-9, spasi, dan hyphen)
  // Karakter yang dihapus diganti dengan spasi.
  slug = slug.replace(/[^a-z0-9 -]/g, ' ');

  // 3. Ganti spasi, tab, atau banyak spasi/hyphen berurutan dengan satu hyphen (-)
  slug = slug.replace(/\s+/g, '-');

  // 4. Hapus hyphen dari awal atau akhir string
  slug = slug.replace(/^-+|-+$/g, '');

  return slug;
}



export const GenerateResetToken = () => {
  return crypto.randomBytes(32).toString("hex");
};


export const HashPassword = async (password: string) => {
  return bcrypt.hash(password, 10);
};

export const ComparePassword = async (password: string, hash: string) => {
  return bcrypt.compare(password, hash);
};


export const ValidatePassword = (password: string) => {
  const PASSWORD_REGEX =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{12,}$/;

  if (!PASSWORD_REGEX.test(password)) {
    throw new BadRequestError(
      "Password minimal 12 karakter, minimal 1 huruf besar, 1 huruf kecil, 1 angka, dan 1 simbol/karakter unik"
    );
  }
};

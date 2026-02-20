"use server";

import { revalidatePath } from "next/cache";

// Oddiy test uchun ma'lumotlar ombori (Vaqtinchalik)
let names: string[] = ["Ali", "Vali"];

export async function addName(formData: FormData) {
  const name = formData.get("username") as string;

  if (!name || name.length < 2) return;

  // Ma'lumotni qo'shish (Real loyihada DB ga yoziladi)
  names.push(name);

  // Sahifani yangilash (Cache-ni tozalash)
  revalidatePath("/");
}

export async function getNames() {
  return names;
}
"use server";

import { z } from "zod";

const signupSchema = z.object({
  name: z.string().trim().min(2, "姓名至少需要 2 个字符"),
  email: z.string().trim().pipe(z.email("请输入有效邮箱地址")),
  seats: z.coerce
    .number("席位数量必须是数字")
    .int("席位数量必须是整数")
    .min(1, "至少需要 1 个席位")
    .max(50, "最多只能申请 50 个席位"),
  plan: z.enum(["starter", "growth", "enterprise"], "请选择一个套餐"),
});

export type SignupFormState = {
  status: "idle" | "error" | "success";
  message: string;
  fields?: {
    name?: string;
    email?: string;
    seats?: string;
    plan?: string;
  };
  errors?: Partial<Record<keyof z.input<typeof signupSchema>, string[]>>;
  data?: z.output<typeof signupSchema>;
};

export const initialSignupFormState: SignupFormState = {
  status: "idle",
  message: "提交后会在 Server Action 中通过 Zod 校验。",
};

export async function validateSignup(
  _prevState: SignupFormState,
  formData: FormData,
): Promise<SignupFormState> {
  const fields = {
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    seats: String(formData.get("seats") ?? ""),
    plan: String(formData.get("plan") ?? ""),
  };

  const parsed = signupSchema.safeParse(fields);

  if (!parsed.success) {
    return {
      status: "error",
      message: "请修正高亮字段后再提交。",
      fields,
      errors: parsed.error.flatten().fieldErrors,
    };
  }

  return {
    status: "success",
    message: "校验通过，服务端收到的是类型安全的数据。",
    fields,
    data: parsed.data,
  };
}

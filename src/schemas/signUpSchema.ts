import { z } from "zod";

export const usernameValidation = z
.string()
.max(20, "Username must not be no more than 20 characters")
.min(2, "Username must be atleast 2 characters")
.regex(/^(?!.*\.\.)(?!.*\.$)[^\W][\w.]{0,29}$/, "Username must not contain any special character")


export const signUpSchema = z.object({
    username: usernameValidation,
    email: z.string().email({message: "Invalid email address"}),
    password: z.string().min(6, {message: "Password must be atleast 6 character"})
})
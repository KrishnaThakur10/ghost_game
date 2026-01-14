import {z} from "zod";

export const messageSchema = z.object({
    content: z.string()
    .min(10, {message: "Message should be more than 10 character long"})
    .max(300, {message: "Message can only be 300 character long "})
})

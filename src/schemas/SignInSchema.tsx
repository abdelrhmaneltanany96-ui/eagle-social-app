import * as zod from "zod";

export const schema = zod.object({
    email: zod
        .string()
        .trim()
        .nonempty("Email is required")
        .regex(
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            "Please enter a valid email address"
        ),
    password: zod
        .string()
        .nonempty("Password is required"),
});;

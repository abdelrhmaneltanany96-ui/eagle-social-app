import * as zod from "zod";
import { getMaxDate } from "../helpers/Date";


export const schema = zod.object({
    name: zod
        .string()
        .trim()
        .nonempty("Name is required")
        .min(2, "Name must be at least 2 characters")
        .max(20, "Name must not exceed 20 characters"),
    email: zod
        .string()
        .trim()
        .nonempty("Email is required")
        .regex(
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            "Please enter a valid email address"
        ),
    dateOfBirth: zod
        .string()
        .nonempty("Date of birth is required")
        .refine(
            (date) => !isNaN(Date.parse(date)),
            "Please enter a valid date"
        )
        .refine(
            (date) => date <= getMaxDate(),
            "You must be at least 18 years old"
        ),
    gender: zod
        .string()
        .nonempty("Gender is required")
        .refine(
            (value) => ["male", "female"].includes(value),
            "Please select a valid gender"
        ),
    password: zod
        .string()
        .nonempty("Password is required")
        .min(8, "Password must be at least 8 characters")
        .regex(/[A-Z]/, "Password must contain an uppercase letter")
        .regex(/[a-z]/, "Password must contain a lowercase letter")
        .regex(/[0-9]/, "Password must contain a number")
        .regex(/[^A-Za-z0-9\s]/, "Password must contain a special character"),
    rePassword: zod
        .string()
        .nonempty("Confirm password is required"),
}).refine(
    (data) => data.password === data.rePassword,
    {
        message: "Passwords do not match",
        path: ["rePassword"],
    }
);
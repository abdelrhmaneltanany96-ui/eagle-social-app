import {
  Form,
  Input,
  Button,
  addToast
} from "@heroui/react";
import { Link } from "react-router-dom";
import { EyeFilledIcon } from "../icons/EyeFilledIcon";
import { EyeSlashFilledIcon } from "../icons/EyeSlashFilledIcon";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { schema } from "../schemas/SignInSchema";
import { AuthService } from "../services/auth.service";

import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

import type { z } from "zod";

type SignInData = z.infer<typeof schema>;


export default function Signin() {

  const [isVisible, setIsVisible] = useState(false);
  const toggleVisibility = () => setIsVisible(!isVisible);

  const [isLoading, setIsLoading] = useState(false);

  const { handleSubmit, register, formState: { errors } } = useForm(
    { resolver: zodResolver(schema) }
  );

  const auth = useContext(AuthContext);

  function handleSignIn(data: SignInData) {

    setIsLoading(true);

    AuthService.signIn(data)
      .then((res) => {
        addToast({
          title: "Success",
          description: res.data.message,
          color: "success",
          classNames: {
            base: "border-l-4 border-l-success",
            icon: "text-success",
          },
        });
        auth?.setToken(res.data.data.token);
      }).catch((err) => {
        if (err.response) {
          addToast({
            title: "Error",
            description: err.response.data.message,
            color: "danger",
            classNames: {
              base: "border-l-4 border-l-danger",
              icon: "text-danger",
            },
          });
        } else {
          addToast({
            title: "Error",
            description: err.message,
            color: "danger",
            classNames: {
              base: "border-l-4 border-l-danger",
              icon: "text-danger",
            },
          });
        }
      }).finally(() => {
        setIsLoading(false);
      });
  }


  return (
    <div className="w-full">

      {/* Heading */}
      <div className="mb-6">
        <h1 className="text-4xl font-bold tracking-tight">
          Welcome back
          <span className="text-eagle-purple">.</span>
        </h1>

        <p className="mt-3 text-sm text-foreground/60">
          Sign in to Eagle and reconnect with your world.
        </p>
      </div>


      {/* Sign In Form */}
      <Form
        onSubmit={handleSubmit(handleSignIn)}
        validationBehavior="aria"
        className="w-full gap-4"
      >

        {/* Email Address */}
        <Input
          isRequired
          type="email"
          label="Email Address"
          placeholder="Enter your email"
          labelPlacement="outside"
          variant="bordered"
          size="lg"
          {...register("email")}
          isInvalid={!!errors.email?.message}
          errorMessage={errors.email?.message}
        />


        {/* Password */}
        <Input
          isRequired
          type={isVisible ? "text" : "password"}
          label="Password"
          placeholder="Enter your password"
          labelPlacement="outside"
          variant="bordered"
          size="lg"
          endContent={
            <button
              aria-label="toggle password visibility"
              className="focus:outline-solid outline-transparent"
              type="button"
              onClick={toggleVisibility}
            >
              {isVisible ? (
                <EyeSlashFilledIcon className="text-2xl text-default-400 pointer-events-none" />
              ) : (
                <EyeFilledIcon className="text-2xl text-default-400 pointer-events-none" />
              )}
            </button>
          }
          {...register("password")}
          isInvalid={!!errors.password?.message}
          errorMessage={errors.password?.message}
        />


        {/* Submit Button */}
        <Button
          type="submit"
          isLoading={isLoading}
          size="lg"
          className="mt-2 w-full bg-eagle-purple font-semibold text-white"
        >
          Sign In
        </Button>

      </Form>


      {/* Sign Up Link */}
      <p className="mt-6 text-center text-sm text-foreground/60">
        Don't have an account?{" "}
        <Link
          to="/auth/signup"
          className="font-semibold text-eagle-purple hover:underline"
        >
          Create an account
        </Link>
      </p>

    </div>
  );
}
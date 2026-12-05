import {
  Form,
  Input,
  Button,
  RadioGroup,
  Radio,
  addToast
} from "@heroui/react";
import { Link, useNavigate } from "react-router-dom";
import { EyeFilledIcon } from "../icons/EyeFilledIcon";
import { EyeSlashFilledIcon } from "../icons/EyeSlashFilledIcon";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { schema } from "../schemas/SignUpSchema";
import { getMaxDate } from "../helpers/Date";
import { AuthService } from "../services/auth.service";


export default function Signup() {

  const [isVisible, setIsVisible] = useState(false);
  const toggleVisibility = () => setIsVisible(!isVisible);

  const [isVisible2, setIsVisible2] = useState(false);
  const toggleVisibility2 = () => setIsVisible2(!isVisible2);

  const [isLoading, setIsloading] = useState(false);

  const { handleSubmit, setValue, register, formState: { errors } } = useForm(
    { resolver: zodResolver(schema) }
  );

  const navigate = useNavigate();

  function handleSignUp(data: any) {
    setIsloading(true),
      AuthService.signUp(data).then((res) => {
        addToast({
          title: "Succes",
          description: res.data.message,
          color: "success",
          classNames: {
            base: "border-l-4 border-l-success",
            icon: "text-success",
          },
        })
        navigate("/auth/signin");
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
          })
        } else {
          addToast({
            title: "Error",
            description: err.message,
            color: "danger",
            classNames: {
              base: "border-l-4 border-l-danger",
              icon: "text-danger",
            },
          })
        }

      }).finally(() => {
        setIsloading(false)


      })
  }

  return (
    <div className="w-full">



      {/* Heading */}
      <div className="mb-6">
        <h1 className="text-4xl font-bold tracking-tight">
          Create an account
          <span className="text-eagle-purple">.</span>
        </h1>

        <p className="mt-3 text-sm text-foreground/60">
          Join Eagle and discover a new way to connect.
        </p>
      </div>



      {/* Sign Up Form */}
      <Form
        onSubmit={handleSubmit(handleSignUp)}
        validationBehavior="aria"
        className="w-full gap-4"
      >

        {/* Name */}
        <Input
          isRequired
          type="text"
          label="Name"
          placeholder="Enter your name"
          labelPlacement="outside"
          variant="bordered"
          size="lg"
          {...register("name")}
          isInvalid={!!errors.name?.message}
          errorMessage={errors.name?.message}
        />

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

        {/* Date of Birth */}
        <Input
          isRequired
          type="date"
          max={getMaxDate()}
          label="Date of Birth"
          labelPlacement="outside"
          variant="bordered"
          size="lg"
          {...register("dateOfBirth")}
          isInvalid={!!errors.dateOfBirth?.message}
          errorMessage={errors.dateOfBirth?.message}
        />

        {/* Gender */}
        <RadioGroup
          isRequired
          label="Gender"
          orientation="horizontal"
          classNames={{
            label: "text-foreground",
            wrapper: "gap-6",
          }}
          name="gender"
          onValueChange={(value) => {
            setValue("gender", value, { shouldValidate: true });
          }}
          isInvalid={!!errors.gender?.message}
          errorMessage={errors.gender?.message}

        >
          <Radio value="male">Male</Radio>
          <Radio value="female">Female</Radio>
        </RadioGroup>

        {/* Password */}
        <Input
          isRequired
          type={isVisible ? "text" : "password"}
          label="Password"
          placeholder="Create a password"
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

        {/* Confirm Password */}
        <Input
          isRequired
          type={isVisible2 ? "text" : "password"}
          label="Confirm Password"
          placeholder="Confirm your password"
          labelPlacement="outside"
          variant="bordered"
          size="lg"
          endContent={
            <button
              aria-label="toggle password visibility"
              className="focus:outline-solid outline-transparent"
              type="button"
              onClick={toggleVisibility2}
            >
              {isVisible2 ? (
                <EyeSlashFilledIcon className="text-2xl text-default-400 pointer-events-none" />
              ) : (
                <EyeFilledIcon className="text-2xl text-default-400 pointer-events-none" />
              )}
            </button>
          }
          {...register("rePassword")}
          isInvalid={!!errors.rePassword?.message}
          errorMessage={errors.rePassword?.message}
        />

        {/* Submit Button */}
        <Button
          type="submit"
          isLoading={isLoading}
          size="lg"
          className="mt-2 w-full bg-eagle-purple font-semibold text-white"
        >
          Create Account
        </Button>

      </Form>

      {/* Sign In Link */}
      <p className="mt-6 text-center text-sm text-foreground/60">
        Already have an account?{" "}
        <Link
          to="/auth/signin"
          className="font-semibold text-eagle-purple hover:underline"
        >
          Sign In
        </Link>
      </p>

    </div>
  );
}
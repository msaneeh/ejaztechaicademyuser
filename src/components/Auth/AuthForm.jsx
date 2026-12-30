import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { Eye, EyeOff, Loader2, Check } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

// components
import Field from "./Field";
import inputClass from "./InputClass";

/* ---------- Schemas ---------- */
const loginSchema = z.object({
  email: z.string().min(1, "Email is required").email("Enter a valid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

const registerSchema = z
  .object({
    name: z.string().min(2, "Name must be at least 2 characters"),
    email: z.string().min(1, "Email is required").email("Enter a valid email"),
    password: z.string().min(6, "Password must be at least 6 characters"),
    confirmPassword: z.string(),
    agreeToTerms: z.literal(true, {
      errorMap: () => ({
        message: "Please agree to the Terms and Privacy Policy to continue.",
      }),
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match",
  });

const AuthForm = ({ mode = "login" }) => {
  const isLogin = mode === "login";
  const navigate = useNavigate();
  const location = useLocation();
  const { login, register: registerUser } = useAuth();

  const [showPassword, setShowPassword] = useState(false);
  const [formError, setFormError] = useState("");

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(isLogin ? loginSchema : registerSchema),
    defaultValues: isLogin
      ? { email: "", password: "" }
      : {
          name: "",
          email: "",
          password: "",
          confirmPassword: "",
          agreeToTerms: false,
        },
  });

  const agreed = watch("agreeToTerms");
  const hasTermsError = Boolean(errors.agreeToTerms);

  const onSubmit = async (values) => {
    setFormError("");
    try {
      if (isLogin) {
        await login({ email: values.email, password: values.password });
      } else {
        await registerUser({
          name: values.name,
          email: values.email,
          password: values.password,
        });
      }

      const redirectTo = location.state?.from?.pathname || "/home";
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setFormError(err?.message || "Something went wrong. Try again.");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      {!isLogin && (
        <Field label="Full name" error={errors.name?.message}>
          <input
            type="text"
            autoComplete="name"
            placeholder="Aisha Bello"
            {...register("name")}
            className={inputClass(errors.name)}
          />
        </Field>
      )}

      <Field label="Email" error={errors.email?.message}>
        <input
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          {...register("email")}
          className={inputClass(errors.email)}
        />
      </Field>

      <Field label="Password" error={errors.password?.message}>
        <div className="relative">
          <input
            type={showPassword ? "text" : "password"}
            autoComplete={isLogin ? "current-password" : "new-password"}
            placeholder="••••••••"
            {...register("password")}
            className={inputClass(errors.password) + " pr-10"}
          />
          <button
            type="button"
            onClick={() => setShowPassword((s) => !s)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            className="
              absolute right-2 top-1/2 -translate-y-1/2
              rounded-full p-1.5 text-muted-foreground
              transition hover:bg-secondary hover:text-foreground
            "
          >
            {showPassword ? (
              <EyeOff className="h-4 w-4" />
            ) : (
              <Eye className="h-4 w-4" />
            )}
          </button>
        </div>
      </Field>

      {!isLogin && (
        <>
          <Field
            label="Confirm password"
            error={errors.confirmPassword?.message}
          >
            <input
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              placeholder="••••••••"
              {...register("confirmPassword")}
              className={inputClass(errors.confirmPassword)}
            />
          </Field>

          {/* Clean Terms & Privacy checkbox */}
          <div>
            <label
              className={`
                group flex cursor-pointer items-start gap-3 rounded-xl border px-3.5 py-3
                transition-colors
                ${
                  hasTermsError
                    ? "border-red-300 bg-red-50/40"
                    : agreed
                    ? "border-primary/30 bg-primary/[0.03]"
                    : "border-border bg-secondary/30 hover:border-primary/25"
                }
              `}
            >
              <span className="relative mt-0.5 flex h-[18px] w-[18px] shrink-0 items-center justify-center">
                <input
                  type="checkbox"
                  {...register("agreeToTerms")}
                  className="peer sr-only"
                />
                <span
                  className="
                    flex h-[18px] w-[18px] items-center justify-center rounded-[6px]
                    border border-border bg-background
                    transition-all duration-150
                    peer-checked:border-primary peer-checked:bg-primary
                    peer-focus-visible:ring-2 peer-focus-visible:ring-ring
                    peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-background
                    group-hover:border-primary/50
                  "
                >
                  <Check
                    className="
                      h-3 w-3 stroke-[3] text-primary-foreground
                      opacity-0 scale-75 transition-all duration-150
                      peer-checked:opacity-100 peer-checked:scale-100
                    "
                  />
                </span>
              </span>

              <span className="text-xs leading-relaxed text-muted-foreground">
                I agree to the{" "}
                <Link
                  to="/terms"
                  target="_blank"
                  onClick={(e) => e.stopPropagation()}
                  className="font-medium text-foreground underline-offset-2 hover:underline"
                >
                  Terms of Service
                </Link>{" "}
                and{" "}
                <Link
                  to="/privacy"
                  target="_blank"
                  onClick={(e) => e.stopPropagation()}
                  className="font-medium text-foreground underline-offset-2 hover:underline"
                >
                  Privacy Policy
                </Link>
                .
              </span>
            </label>

            {hasTermsError && (
              <p className="mt-1.5 pl-0.5 text-xs text-red-600">
                {errors.agreeToTerms.message}
              </p>
            )}
          </div>
        </>
      )}

      {isLogin && (
        <div className="flex justify-end">
          <a
            href="/forgot-password"
            className="text-xs font-medium text-muted-foreground hover:text-foreground"
          >
            Forgot password?
          </a>
        </div>
      )}

      {formError && (
        <p className="rounded-xl border border-border bg-secondary/60 px-3 py-2 text-xs text-foreground">
          {formError}
        </p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="
          inline-flex h-11 w-full items-center justify-center gap-2
          rounded-full bg-primary px-6
          text-sm font-medium text-primary-foreground
          transition hover:opacity-90
          disabled:cursor-not-allowed disabled:opacity-60
          focus:outline-none focus-visible:ring-2
          focus-visible:ring-ring focus-visible:ring-offset-2
          focus-visible:ring-offset-background
        "
      >
        {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
        {isLogin ? "Sign in" : "Create account"}
      </button>
    </form>
  );
};

export default AuthForm;
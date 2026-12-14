import { useEffect, useState, type ReactNode } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle, XCircle } from "lucide-react";
import { z } from "zod";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { cn } from "@/lib/utils";
import { sendContactMessage } from "@/services/email";

const contactSchema = z.object({
    name: z.string().trim().min(2, "Enter at least 2 characters."),
    email: z.email("Enter a valid email address, like name@example.com."),
    message: z.string().trim().min(10, "Write at least 10 characters."),
});

type ContactValues = z.infer<typeof contactSchema>;
type SendStatus = "idle" | "sent" | "failed";

const STATUS_RESET_MS = 5000;

const fieldBase =
    "w-full rounded-lg border border-zinc-700 bg-zinc-900 px-4 text-white placeholder:text-zinc-500 " +
    "transition-colors outline-none focus:border-red-500 aria-[invalid=true]:border-red-500";

interface FieldProps {
    id: keyof ContactValues;
    label: string;
    error?: string;
    children: ReactNode;
}

const Field = ({ id, label, error, children }: FieldProps) => (
    <div className="flex flex-col gap-2">
        <label htmlFor={id} className="text-sm font-medium text-zinc-200">
            {label}
        </label>
        {children}
        {error && (
            <p id={`${id}-error`} className="text-sm text-red-400">
                {error}
            </p>
        )}
    </div>
);

export const ContactForm = () => {
    const [status, setStatus] = useState<SendStatus>("idle");
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting },
    } = useForm<ContactValues>({ resolver: zodResolver(contactSchema) });

    useEffect(() => {
        if (status === "idle") return;
        const timer = setTimeout(() => setStatus("idle"), STATUS_RESET_MS);
        return () => clearTimeout(timer);
    }, [status]);

    const onSubmit = async (values: ContactValues) => {
        setStatus("idle");
        try {
            await sendContactMessage(values);
            setStatus("sent");
            reset();
        } catch (error) {
            console.error("Could not send contact message", error);
            setStatus("failed");
        }
    };

    const describedBy = (field: keyof ContactValues) => (errors[field] ? `${field}-error` : undefined);

    return (
        <form
            noValidate
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col gap-6 rounded-2xl border border-white/10 bg-zinc-950/80 p-6 backdrop-blur-md md:p-8"
        >
            <Field id="name" label="Name" error={errors.name?.message}>
                <input
                    id="name"
                    autoComplete="name"
                    aria-invalid={!!errors.name}
                    aria-describedby={describedBy("name")}
                    className={cn(fieldBase, "h-12")}
                    {...register("name")}
                />
            </Field>

            <Field id="email" label="Email" error={errors.email?.message}>
                <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    aria-invalid={!!errors.email}
                    aria-describedby={describedBy("email")}
                    className={cn(fieldBase, "h-12")}
                    {...register("email")}
                />
            </Field>

            <Field id="message" label="Message" error={errors.message?.message}>
                <textarea
                    id="message"
                    rows={5}
                    aria-invalid={!!errors.message}
                    aria-describedby={describedBy("message")}
                    className={cn(fieldBase, "min-h-36 resize-y py-3")}
                    {...register("message")}
                />
            </Field>

            <button
                type="submit"
                disabled={isSubmitting}
                className="flex h-12 items-center justify-center gap-3 rounded-md bg-red-600 font-semibold transition-colors hover:bg-red-700 disabled:opacity-60"
            >
                {isSubmitting && (
                    <span aria-hidden className="size-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                )}
                {isSubmitting ? "Sending message..." : "Send message"}
            </button>

            <div aria-live="polite">
                {status === "sent" && (
                    <Alert className="border-green-500/40 bg-green-500/10 text-green-300">
                        <CheckCircle aria-hidden />
                        <AlertTitle>Message sent</AlertTitle>
                        <AlertDescription className="text-green-200/80">
                            Thanks for writing. I'll reply to your email soon.
                        </AlertDescription>
                    </Alert>
                )}
                {status === "failed" && (
                    <Alert variant="destructive">
                        <XCircle aria-hidden />
                        <AlertTitle>Message not sent</AlertTitle>
                        <AlertDescription>
                            The email service didn't respond. Try again, or reach me on LinkedIn.
                        </AlertDescription>
                    </Alert>
                )}
            </div>
        </form>
    );
};

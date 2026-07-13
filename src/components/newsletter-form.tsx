import { FormEvent, useState } from "react";
import { Link } from "react-router-dom";
import { useMutation } from "@animaapp/playground-react-sdk";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";

export function NewsletterForm() {
  const { create, isPending, error } = useMutation("NewsletterSubscription");
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!email || !consent) return;

    try {
      await create({ email, consent });
      setSubmitted(true);
      setEmail("");
      setConsent(false);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-xl border border-border bg-primary px-8 py-8"
    >
      <div className="mb-6 space-y-3">
        <h3 className="text-2xl text-primary-foreground">
          Join the late-night list
        </h3>
        <p className="max-w-2xl text-sm text-gray-100">
          Get early access to limited capsules, product restocks, and editorial
          drops shaped by caffeine culture.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-[1fr_auto]">
        <label className="flex flex-col gap-2">
          <span className="text-sm text-primary-foreground">Email address</span>
          <input
            type="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="h-12 rounded-lg border border-border bg-neutral px-4 text-sm text-neutral-foreground"
            placeholder="you@example.com"
          />
        </label>
        <div className="flex items-end">
          <Button
            type="submit"
            disabled={isPending || !consent}
            className="h-12 w-full bg-secondary text-secondary-foreground hover:bg-tertiary md:w-auto"
          >
            {submitted
              ? "Subscribed"
              : isPending
                ? "Submitting..."
                : "Join community"}
          </Button>
        </div>
      </div>

      <div className="mt-5 flex items-start gap-3">
        <Checkbox
          id="newsletter-consent"
          checked={consent}
          onCheckedChange={(checked) => setConsent(Boolean(checked))}
          className="mt-1 border-border data-[state=checked]:bg-secondary data-[state=checked]:text-secondary-foreground"
        />
        <label htmlFor="newsletter-consent" className="text-sm text-gray-100">
          I agree to receive updates and understand the use of my data under the{" "}
          <Link
            to="/legal/privacy"
            className="text-primary-foreground underline underline-offset-4 hover:text-tertiary"
          >
            privacy policy
          </Link>
          .
        </label>
      </div>

      {error && (
        <p className="mt-4 text-sm text-warning-foreground">
          Unable to subscribe right now. Please try again.
        </p>
      )}
    </form>
  );
}

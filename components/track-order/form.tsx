"use client";

import { type FormEvent, useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { WhatsAppIcon } from "@/components/ui/page-cards";

// There is no public order lookup, so the number is sent to us on WhatsApp and we reply with the status.
export function TrackOrderForm({ siteName, whatsapp }: { siteName: string; whatsapp: string }) {
  const [orderNumber, setOrderNumber] = useState("");
  const [invalid, setInvalid] = useState(false);

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const number = orderNumber.replace(/[^\w-]/g, "");
    if (!/[a-z0-9]/i.test(number)) {
      setInvalid(true);
      return;
    }
    const message = `Hello ${siteName}, I would like an update on my order #${number}.`;
    window.open(
      `https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer",
    );
  }

  return (
    <form className="grid gap-4" noValidate onSubmit={handleSubmit}>
      <div className="grid gap-2">
        <Label htmlFor="order-number">Order number</Label>
        <Input
          aria-describedby={invalid ? "order-number-error" : undefined}
          aria-invalid={invalid}
          autoComplete="off"
          className="h-12"
          id="order-number"
          onChange={(event) => {
            setOrderNumber(event.target.value);
            setInvalid(false);
          }}
          placeholder="For example 1001"
          required
          value={orderNumber}
        />
        {invalid && (
          <p className="text-sm text-destructive" id="order-number-error" role="alert">
            Enter a valid order number.
          </p>
        )}
      </div>
      <Button
        className="h-12 w-fit rounded-full border border-primary-hover bg-linear-to-b from-primary from-65% to-[#ffae78] px-6 text-base text-white shadow-lg ring-1 ring-white/25 ring-inset hover:shadow-xl"
        size="lg"
        type="submit"
      >
        <WhatsAppIcon className="size-5" />
        Ask us on WhatsApp
      </Button>
    </form>
  );
}

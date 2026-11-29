"use client";

import type { CartData } from "@shopify/hydrogen";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { LoaderIcon as Loader2, XIcon as X } from "@/components/ui/icon";
import { Input } from "@/components/ui/input";
import { useCart, useCartForm } from "@/lib/cart/client";

interface DiscountFormProps {
  cart: CartData;
}

export function DiscountForm({ cart }: DiscountFormProps) {
  const { formProps, register } = useCartForm();
  const discountErrors = useCart((state) => state.errors.discountCodes);
  const pendingDiscountCodes = useCart((state) => state.pending.discountCodes);
  const [code, setCode] = useState("");
  const [localError, setLocalError] = useState<string | null>(null);
  const isPending = pendingDiscountCodes.size > 0;
  const error =
    localError ??
    Array.from(discountErrors.values()).flatMap((group) => [
      ...group.userErrors,
      ...group.warnings,
    ])[0]?.message ??
    null;
  // An invalid code is not shown as a chip; its error text explains it.
  const appliedCodes = cart.discountCodes.filter(
    (discount) => discount.applicable || pendingDiscountCodes.has(discount.code),
  );
  return (
    <div className="grid gap-2.5">
      <form
        {...formProps({
          afterSubmit: () => setCode(""),
          beforeSubmit: (event) => {
            const normalized = code.trim().toUpperCase();
            if (!normalized) {
              event.preventDefault();
              setLocalError("Enter a valid discount code");
              return;
            }
            if (cart.discountCodes.some((discount) => discount.code.toUpperCase() === normalized)) {
              event.preventDefault();
              return;
            }
            const input = event.currentTarget.elements.namedItem("discountCode");
            if (input instanceof HTMLInputElement) input.value = normalized;
            setLocalError(null);
          },
        })}
        className="flex gap-2.5"
      >
        <Input
          type="text"
          {...register("discountCode", { value: code })}
          value={code}
          onChange={(event) => {
            setCode(event.target.value);
            if (localError) setLocalError(null);
          }}
          placeholder="Discount code"
          aria-label="Discount code"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? "discount-error" : undefined}
          disabled={isPending}
          autoComplete="off"
          spellCheck={false}
          className="h-11 flex-1 rounded-full px-4 sm:h-10"
        />
        <Button
          {...register("discount-apply")}
          className="h-11 rounded-full px-5 sm:h-10"
          type="submit"
          disabled={isPending || code.trim() === ""}
        >
          {isPending ? (
            <>
              <Loader2 className="size-4 animate-spin" aria-hidden="true" />
              <span className="sr-only">Apply</span>
            </>
          ) : (
            "Apply"
          )}
        </Button>
      </form>

      {error ? (
        <p id="discount-error" role="alert" className="text-xs text-destructive">
          {error}
        </p>
      ) : null}

      {appliedCodes.length > 0 ? (
        <ul className="flex flex-wrap gap-1.5" aria-label="Discount">
          {appliedCodes.map((discount) => {
            return (
              <li key={discount.code}>
                {/* Hydrogen reads FormData from the native submit event, before a React onClick could populate a shared input. */}
                <form
                  {...formProps({
                    beforeSubmit: () => {
                      setLocalError(null);
                    },
                  })}
                  className="inline-flex items-center gap-1 rounded-full bg-primary py-0.5 pr-0.5 pl-2.5 text-xs text-primary-foreground"
                >
                  <input type="hidden" {...register("discountCode", { value: discount.code })} />
                  <span>{discount.code}</span>
                  <button
                    {...register("discount-remove")}
                    type="submit"
                    aria-label={`${"Remove discount"}: ${discount.code}`}
                    disabled={isPending}
                    className="inline-flex size-11 cursor-pointer items-center justify-center rounded-full hover:bg-primary-foreground/15 disabled:cursor-not-allowed sm:size-7"
                  >
                    <X className="size-3" aria-hidden="true" />
                  </button>
                </form>
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}

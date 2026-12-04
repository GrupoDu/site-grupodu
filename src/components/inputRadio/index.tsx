"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import toast from "react-hot-toast";
import { ChangeEvent } from "react";

/**
 * Componente de input checkbox
 *
 * @param props
 * @param {string} props.value - valor do checkbox
 */
export const InputRadio = ({ value }: { value: string }) => {
  const router = useRouter();
  const pathname = usePathname();
  const encodedValue = encodeURIComponent(value);
  const searchParams = useSearchParams();

  function handleCheckValue(e: ChangeEvent<HTMLInputElement>) {
    const filterParams = new URLSearchParams(searchParams.toString());

    if (e.target.checked) {
      filterParams.set("filter", encodedValue);
      router.push(`${pathname}?${filterParams}`);
      toast.success("Filtro aplicado.");
    }
  }

  return (
    <input
      type="radio"
      value={value}
      name="product-filter"
      className="checkbox-product-type"
      onChange={handleCheckValue}
    />
  );
};

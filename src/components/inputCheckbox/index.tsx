"use client";

import styles from "./styles.module.scss";
import {
  ChangeEvent,
  ChangeEventHandler,
  Dispatch,
  RefObject,
  SetStateAction,
} from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

export const InputCheckbox = ({
  value,
  valueListRef,
}: {
  value: string;
  valueListRef: RefObject<string[]>;
}) => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const handleInputCheck = (e: ChangeEvent<HTMLInputElement>) => {
    const params = new URLSearchParams(searchParams.toString());

    if (e.target.checked) {
      valueListRef.current.push(e.target.value);
    } else {
      clearValue(valueListRef, e.target.value);
    }

    const listJoined = valueListRef.current.join(",");
    const encodedUrl = encodeURIComponent(listJoined);
    params.set("tags", encodedUrl);
    router.push(`${pathname}?${params.toString()}`);
  };

  return (
    <input
      type={"checkbox"}
      value={value}
      onChange={(e) => handleInputCheck(e)}
    />
  );
};

function clearValue(valueListRef: RefObject<string[]>, value: string) {
  valueListRef.current = valueListRef.current.filter((p) => p !== value);
}

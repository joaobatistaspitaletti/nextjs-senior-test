"use client";

import { Input } from "@/components/ui/input";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";


export default function SearchInput() {
  const router = useRouter();
  const searchParams = useSearchParams();


  const [value, setValue] = useState(searchParams.get("search") || "");


  useEffect(() => {
    const timeout = setTimeout(() => {
      router.push(`/users?search=${value}`);
    }, 300);


    return () => clearTimeout(timeout);
  }, [value]);


  return (
    <Input
      placeholder="Buscar usuário..."
      value={value}
      onChange={e => setValue(e.target.value)}
    />
  );
}
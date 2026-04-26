"use client";

import React from "react";
import { Controller, useFormContext } from "react-hook-form";
import { cn } from "@/libs/utils";
import { Input } from "../ui/input";

type RHFInputProps = React.ComponentProps<typeof Input> & {
  name: string;
  mainClass?: string;
};

export const RHFInput = ({ name, mainClass, ...props }: RHFInputProps) => {
  const { control } = useFormContext();

  return (
    <div className={cn("mb-4", mainClass)}>
      <Controller
        name={name}
        control={control}
        render={({ field, fieldState }) => (
          <Input
            {...props}
            {...field}
            value={field.value ?? ""}
            error={fieldState.error?.message}
          />
        )}
      />
    </div>
  );
};

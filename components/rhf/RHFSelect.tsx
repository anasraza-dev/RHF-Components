"use client";

import React from "react";
import { Controller, useFormContext } from "react-hook-form";
import { cn } from "@/libs/utils";
import { Input } from "../ui/input";
import { AppSelect } from "../ui/AppSelect";

type RHFSelectProps = React.ComponentProps<typeof AppSelect> & {
  name: string;
  mainClass?: string;
};

export const RHFSelect = ({ name, mainClass, ...props }: RHFSelectProps) => {
  const { control } = useFormContext();

  return (
    <div className={cn("mb-4", mainClass)}>
      <Controller
        name={name}
        control={control}
        render={({ field, fieldState }) => (
          <AppSelect
            {...props}
            {...field}
            value={field.value ?? ""}
            onValueChange={field.onChange}
            error={fieldState.error?.message}
          />
        )}
      />
    </div>
  );
};

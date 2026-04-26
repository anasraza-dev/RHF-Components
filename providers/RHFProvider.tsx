"use client"

import React from "react";
import { FormProvider, UseFormReturn, FieldValues } from "react-hook-form";

type RHFProviderProps<T extends FieldValues> = {
  children: React.ReactNode;
  onSubmit: (data: T) => void;
  methods: UseFormReturn<T>;
  className?: string;
};

export const RHFProvider = <T extends FieldValues>({
  children,
  onSubmit,
  methods,
  className = "",
}: RHFProviderProps<T>) => {
  return (
    <FormProvider {...methods}>
      <form
        onSubmit={methods.handleSubmit(onSubmit)}
        className={`w-full h-full ${className}`}
      >
        {children}
      </form>
    </FormProvider>
  );
};

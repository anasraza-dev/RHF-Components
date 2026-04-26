"use client";

import { RHFInput } from "@/components/rhf/RHFInput";
import { RHFProvider } from "@/providers/RHFProvider";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useForm } from "react-hook-form";
import { RHFSelect } from "@/components/rhf/RHFSelect";

const Home = () => {
  const schema = yup.object({
    email: yup.string().email().required(),
    password: yup.string().min(6).required(),
    country: yup.string().required(),
    

  });

  const methods = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  return (
    <div className=" bg-black! p-4 ">
      <RHFProvider
        methods={methods}
        onSubmit={(data) => console.log("data:", data)}
      >
 
        <RHFInput name="number" type="number" />
        <RHFInput name="email" />
        <RHFInput name="password" />

        <RHFSelect
          name="country"
          placeholder="Select country"
          options={[
            { label: "Pakistan", value: 1 },
            { label: "United States", value: 2 },
          ]}
        />

        <button type="submit">Submit</button>
      </RHFProvider>
    </div>
  );
};

export default Home;

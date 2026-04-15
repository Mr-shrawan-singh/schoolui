import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import React from "react";
import { userSchema,type UserFormData } from "../../schemas/userSchema";

import InputField from "../../components/form/InputField";
import FileField from "../../components/form/FileField";
import { createUser, updateUser } from "../../api/userApi";

type Mode = "create" | "edit" | "view";

type Props = {
  mode: Mode;
  userData?: any;
  onSuccess: () => void;
};

const UserForm = ({ mode, userData, onSuccess }: Props) => {
  const {
    control,
    handleSubmit,
    reset,
  } = useForm<UserFormData>({
    resolver: zodResolver(userSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      phone: "",
      address: "",
      aadhar: "",
      image: undefined,
    },
  });

  useEffect(() => {
  if (mode === "create") {
    reset({
      name: "",
      email: "",
      password: "",
      phone: "",
      address: "",
      aadhar: "",
      image: undefined,
    });
  }

  if ((mode === "edit" || mode === "view") && userData) {
    reset({
      name: userData.name || "",
      email: userData.email || "",
      password: "",
      phone: userData.phone || "",
      address: userData.address || "",
      aadhar: userData.aadhar || "",
      image: undefined,
    });
  }
}, [mode, userData, reset]);
console.log("UserForm Props:", { mode, userData }); // Debug log


  const isView = mode === "view";



 const onSubmit = async (data: UserFormData) => {
  try {
    const formData = new FormData();

    formData.append("name", data.name);
    formData.append("email", data.email);
    formData.append("password", data.password);
    formData.append("phone", data.phone);
    formData.append("address", data.address);
    formData.append("aadhar", data.aadhar);

    // ✅ IMPORTANT: file append
    if (data.image) {
      formData.append("image", data.image);
    }

    if (mode === "edit" && userData?.id) {
      await updateUser(userData.id, formData);
    } else {
      await createUser(formData);
    }

    onSuccess();
  } catch (error) {
    console.error("Error submitting form:", error);
  }
};

  return (
    <div>
      {/* Title */}
      <h2 className="text-xl font-bold mb-4">
        {mode === "edit"
          ? "Edit User"
          : mode === "view"
          ? "View User"
          : "Create User"}
      </h2>

      <form onSubmit={handleSubmit(onSubmit)}>
        <InputField<UserFormData>
          name="name"
          control={control}
          label="Name"
          placeholder="Enter name"
        />

        <InputField<UserFormData>
          name="email"
          control={control}
          label="Email"
        />

        {!isView && (
          <InputField<UserFormData>
            name="password"
            control={control}
            label="Password"
          />
        )}

        <InputField<UserFormData>
          name="phone"
          control={control}
          label="Phone"
        />

        <InputField<UserFormData>
          name="address"
          control={control}
          label="Address"
        />

        <InputField<UserFormData>
          name="aadhar"
          control={control}
          label="Aadhar"
        />

        {!isView && (
          <FileField<UserFormData>
            name="image"
            control={control}
            label="Profile Image"
          />
        )}

        {/* Button */}
        {mode !== "view" && (
          <button className="bg-blue-600 text-white px-4 py-2 rounded w-full">
            {mode === "edit" ? "Update" : "Create"}
          </button>
        )}
      </form>
    </div>
  );
};

export default React.memo(UserForm);
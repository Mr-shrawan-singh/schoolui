import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import React, { useState } from "react";

import InputField from "../../components/form/InputField";
import { paymentSchema } from "../../schemas/feeManagement.validation";
import { makePayment } from "../../api/feeManagementApi";
import toast from "react-hot-toast";

type Props = {
  studentFeeId: number;
  onSuccess: () => void;
};

const PaymentForm = ({ studentFeeId, onSuccess }: Props) => {
  const [loading, setLoading] = useState(false);
console.log("PaymentForm studentFeeId:", studentFeeId);
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(paymentSchema),
    defaultValues: {
      amount:0,
      paymentMode: "",
    },
  });

  const onSubmit = async (form: any) => {
    try {
      setLoading(true);

      await makePayment({
        studentFeeId,
        amount: Number(form.amount), // ensure number
        paymentMode: form.paymentMode,
        paymentDate: new Date(),
      });

      toast.success("Payment successful");
      onSuccess();
    } catch (err: any) {
      console.error("Payment error:", err);
      toast.error(err?.response?.data?.message || "Payment failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit, (err) => console.log("Validation Errors:", err))}>
      {/* Amount */}
      <InputField
        name="amount"
        type="number"
        control={control}
        label="Amount"
      />
      {errors.amount && (
        <p className="text-red-500 text-sm mt-1">
          {errors.amount.message as string}
        </p>
      )}

      {/* Payment Mode */}
      <InputField
        name="paymentMode"
        control={control}
        label="Payment Mode"
      />
      {errors.paymentMode && (
        <p className="text-red-500 text-sm mt-1">
          {errors.paymentMode.message as string}
        </p>
      )}

      {/* Submit Button */}
      <button
        type="submit"
        disabled={loading}
        className="bg-green-600 text-white w-full p-2 rounded mt-4 disabled:opacity-50"
      >
        {loading ? "Processing..." : "Pay"}
      </button>
    </form>
  );
};

export default React.memo(PaymentForm);
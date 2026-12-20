import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { LuSendHorizonal } from "react-icons/lu";

const ContactForm = () => {
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      const response = await fetch(
        "https://formsubmit.co/ajax/Syedyaamin1604@gmail.com",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        },
      );

      const result = await response.json();

      if (result.success) {
        alert("Message sent!");
        reset();
      } else {
        alert("Failed to send message.");
      }
    } catch {
      alert("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {loading && (
        <div className="absolute inset-0 top-0 bg-zinc-800/90 backdrop-blur-sm flex items-center justify-center z-99">
          <div className="h-12 w-12 border-4 border-[var(--accent)] border-t-transparent rounded-full animate-spin" />
        </div>
      )}

      <div className="min-h-screen bg-[#0a0a0a] text-white flex items-center justify-center pt-24 px-6">
        <div className="w-full max-w-3xl text-center relative">
          {/* Header */}
          <h2 className="reveal-top text-4xl md:text-5xl font-bold mb-4 tracking-tight">
            Get in Touch
          </h2>
          <p className="reveal-bottom text-zinc-400 text-sm md:text-base mb-12 max-w-md mx-auto leading-relaxed">
            Have a project in mind or just want to say hi? Drop me a message
            below.
          </p>

          {/* Form */}
          <form
            onSubmit={handleSubmit(onSubmit)}
            className={`reveal-bottom space-y-4 transition-all duration-300 ${
              loading ? "blur-sm pointer-events-none" : ""
            }`}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
              {/* Full Name */}
              <div className="group text-left">
                <label className="block text-[10px] uppercase tracking-widest text-zinc-500 font-bold mb-2 group-focus-within:text-[var(--accent)]">
                  Full Name
                </label>
                <input
                  {...register("fullName", { required: "Name is required" })}
                  placeholder="John Doe"
                  className={`w-full bg-transparent border-b py-2 focus:outline-none ${
                    errors.fullName
                      ? "border-red-500"
                      : "border-zinc-800 focus:border-zinc-400"
                  }`}
                />
                {errors.fullName && (
                  <span className="text-[10px] text-red-500 uppercase">
                    {errors.fullName.message}
                  </span>
                )}
              </div>

              {/* Email */}
              <div className="group text-left">
                <label className="block text-[10px] uppercase tracking-widest text-zinc-500 font-bold mb-2 group-focus-within:text-[var(--accent)]">
                  Email Address
                </label>
                <input
                  {...register("email", {
                    required: "Email is required",
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: "Invalid email address",
                    },
                  })}
                  placeholder="john@example.com"
                  className={`w-full bg-transparent border-b py-2 focus:outline-none ${
                    errors.email
                      ? "border-red-500"
                      : "border-zinc-800 focus:border-zinc-400"
                  }`}
                />
                {errors.email && (
                  <span className="text-[10px] text-red-500 uppercase">
                    {errors.email.message}
                  </span>
                )}
              </div>
            </div>

            {/* Message */}
            <div className="group text-left">
              <label className="block text-[10px] uppercase tracking-widest text-zinc-500 font-bold mb-2 group-focus-within:text-[var(--accent)]">
                Message
              </label>
              <textarea
                {...register("message", { required: "Please enter a message" })}
                rows="4"
                placeholder="How can I help you?"
                className={`w-full bg-transparent border-b py-2 resize-none focus:outline-none ${
                  errors.message
                    ? "border-red-500"
                    : "border-zinc-800 focus:border-zinc-400"
                }`}
              />
              {errors.message && (
                <span className="text-[10px] text-red-500 uppercase">
                  {errors.message.message}
                </span>
              )}
            </div>

            {/* Submit */}
            <div className="flex justify-center pt-6">
              <button
                type="submit"
                className="flex items-center gap-2 bg-[var(--accent)]
                         hover:bg-[var(--accent-hover)] font-bold
                         py-3 px-8 rounded-lg transition-all
                         shadow-[0_0_20px_rgba(37,99,235,0.4)]
                         hover:shadow-[0_0_30px_rgba(37,99,235,0.6)]
                         active:scale-95"
              >
                Send Message
                <LuSendHorizonal />
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};
export default ContactForm;

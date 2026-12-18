
"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */

import { useEffect, useState } from "react";
import { Exam } from "@/interfaces/entrance-interface";
import { emailService } from "@/services/email.service";
import { useLoader } from "@/providers/LoadingProvider";
import { useSnackbar } from "@/providers/SnackbarProvider";
import { getCachedExams } from "@/services/EntranceCache";

const CATEGORIES = [
  { value: "MCA Entrance Prep", label: "MCA Entrance Prep", icon: "🎯" },
  { value: "College & Admissions", label: "College & Admissions", icon: "🏫" },
  { value: "MCA Academics", label: "MCA Academics", icon: "📖" },
  { value: "Skills & Placement", label: "Skills & Placement", icon: "⚡" },
];

interface CounsellingFormProps {
  sourcePage: "exam-info" | "paperset" | "home";
  sourceSlug: string;
  dark?: boolean;
}

export function CounsellingForm({
  sourcePage,
  sourceSlug,
  dark = false,
}: CounsellingFormProps) {
  const { showLoader, hideLoader } = useLoader();
  const { showMessage } = useSnackbar();

  const [states, setStates] = useState<any[]>([]);
  const [cities, setCities] = useState<any[]>([]);
  const [exams, setExams] = useState<Exam[]>([]);
  const [selectedStateIso, setSelectedStateIso] = useState("");

  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    phone: "",
    state: "",
    city: "",
    category: "",
    exam: "",
    message: "",
  });

  const [errors, setErrors] = useState<any>({});

  const resetForm = () => {
    setFormData({
      fullname: "",
      email: "",
      phone: "",
      state: "",
      city: "",
      category: "",
      exam: "",
      message: "",
    });
    setSelectedStateIso("");
    setCities([]);
    setExams([]);
    setErrors({});
  };

  useEffect(() => {
    const loadStates = async () => {
      const { State } = await import("india-state-city");
      setStates(State.getAllStates());
    };
    loadStates();
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleStateChange = async (
    e: React.ChangeEvent<HTMLSelectElement>
  ) => {
    const isoCode = e.target.value;
    const stateObj = states.find((s) => s.isoCode === isoCode);

    setSelectedStateIso(isoCode);

    const { City } = await import("india-state-city");
    setCities(City.getCitiesOfState(isoCode));

    setFormData((prev) => ({
      ...prev,
      state: stateObj?.name || "",
      city: "",
    }));
  };

  const handleCityChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, city: e.target.value }));
  };

  const handleCategorySelect = async (value: string) => {
    setFormData((prev) => ({
      ...prev,
      category: value,
      exam: value === "MCA Entrance Prep" ? prev.exam : "",
    }));

    if (value === "MCA Entrance Prep") {
      const entrances = await getCachedExams();
      const allExams =
        entrances?.flatMap((entrance) => entrance.exams || []) || [];
      setExams(allExams);
    } else {
      setExams([]);
    }
  };

  const handleExamChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, exam: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const newErrors: any = {};

    if (!formData.fullname.trim())
      newErrors.fullname = "Full Name is required.";
    if (!formData.email.trim())
      newErrors.email = "Email is required.";
    if (!formData.phone.trim())
      newErrors.phone = "Phone is required.";
    if (!formData.state)
      newErrors.state = "State is required.";
    if (!formData.city)
      newErrors.city = "City is required.";
    if (!formData.category)
      newErrors.category = "Please select a category.";
    if (
      formData.category === "MCA Entrance Prep" &&
      !formData.exam
    )
      newErrors.exam = "Please select an exam.";

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;

    showLoader();

    try {
      const res = await emailService.sendCounsellingEmail({
        ...formData,
        sourcePage,
        sourceSlug,
        sourceUrl:
          typeof window !== "undefined" ? window.location.href : "",
      });

      if (res.data?.success) {
        showMessage(res.data?.message, "success");
        resetForm();
      } else {
        showMessage(
          res.data?.message || "Something went wrong.",
          "error"
        );
      }
    } catch {
      showMessage("Something went wrong.", "error");
    } finally {
      hideLoader();
    }
  };

  // Theme classes
  const theme = {
    card: dark
      ? "bg-cyan-900 border-cyan-800 shadow-xl"
      : "bg-[#f8f7f4]/90 border-gray-200 shadow-lg",

    heading: dark
      ? "text-white"
      : "text-amber-700",

    label: dark
      ? "text-[#f8f7f4]"
      : "text-cyan-900",

    input:
      "w-full border px-2.5 py-1.5 rounded-lg text-[12px] placeholder:transition focus:outline-none focus:border-amber-400 transition h-8",
    inputTheme: dark
      ? "bg-cyan-950/60 border-cyan-700 text-white placeholder:text-[#f8f7f4]/70"
      : "bg-white border-gray-200 text-cyan-950 placeholder:text-gray-400",

    select:
      "border px-2 py-1.5 h-8 text-[12px] rounded-lg w-full focus:outline-none focus:border-amber-400 transition",
    selectTheme: dark
      ? "bg-cyan-950/60 border-cyan-700 text-white"
      : "bg-white border-gray-200 text-cyan-950",

    textarea: dark
      ? "bg-cyan-950/60 border-cyan-700 text-white placeholder:text-[#f8f7f4]/70"
      : "bg-gray-50 border-gray-200 text-cyan-950 placeholder:text-gray-400",

    categoryInactive: dark
      ? "bg-cyan-950/50 text-[#f8f7f4] border-cyan-700 hover:border-amber-400"
      : "bg-white text-cyan-900 border-gray-200 hover:border-amber-400",

    phonePrefix: dark
      ? "text-[#f8f7f4]"
      : "text-cyan-950",
  };

  const inputCls = `${theme.input} ${theme.inputTheme}`;
  const selectCls = `${theme.select} ${theme.selectTheme}`;

  return (
    <div
      className={`w-full border rounded-2xl overflow-hidden ${theme.card}`}
    >
      {/* Amber accent */}
      <div className="h-0.5 bg-gradient-to-r from-amber-500 to-amber-400" />

      <div className="p-4 sm:p-5">
        <h3 className={`text-[15px] sm:text-base font-semibold mb-4 ${theme.heading}`}>
          Free Counselling
        </h3>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3">

          {/* Name */}
          <div className="flex flex-col gap-1">
            <input
              name="fullname"
              onChange={handleChange}
              value={formData.fullname}
              type="text"
              className={inputCls}
              placeholder="First and Last name"
            />
            {errors.fullname && (
              <span className="text-red-400 text-[11px]">
                {errors.fullname}
              </span>
            )}
          </div>

          {/* Email */}
          <div className="flex flex-col gap-1">
            <input
              name="email"
              value={formData.email}
              type="email"
              onChange={handleChange}
              className={inputCls}
              placeholder="Email ID"
            />
            {errors.email && (
              <span className="text-red-400 text-[11px]">
                {errors.email}
              </span>
            )}
          </div>

          {/* Phone */}
          <div className="flex flex-col gap-1">
            <div className="flex gap-2 items-center">
              <span className={`text-[13px] text-amber-100 font-semibold shrink-0 ${theme.phonePrefix}`}>
                +91
              </span>
              <input
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                type="text"
                className={inputCls}
                placeholder="Phone number"
              />
            </div>
            {errors.phone && (
              <span className="text-red-400 text-[11px]">
                {errors.phone}
              </span>
            )}
          </div>

          {/* State + City */}
          <div className="grid grid-cols-2 gap-2.5">
            <div className="flex flex-col gap-1">
              <select
                className={selectCls}
                value={selectedStateIso}
                onChange={handleStateChange}
              >
                <option value="">Select State</option>
                {states.map((state) => (
                  <option key={state.isoCode} value={state.isoCode}>
                    {state.name}
                  </option>
                ))}
              </select>
              {errors.state && (
                <span className="text-red-400 text-[11px]">
                  {errors.state}
                </span>
              )}
            </div>

            <div className="flex flex-col gap-1">
              <select
                className={selectCls}
                value={formData.city}
                onChange={handleCityChange}
                disabled={!cities.length}
              >
                <option value="">Select City</option>
                {cities.map((city) => (
                  <option key={city.name} value={city.name}>
                    {city.name}
                  </option>
                ))}
              </select>
              {errors.city && (
                <span className="text-red-400 text-[11px]">
                  {errors.city}
                </span>
              )}
            </div>
          </div>

          {/* Category pills */}
          <div className="flex flex-col gap-1.5 pt-1">
            <span className={`text-[13px] font-bold text-amber-100 ${theme.label}`}>
              I need help with
            </span>

            <div className="flex flex-wrap gap-1.5">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.value}
                  type="button"
                  onClick={() => handleCategorySelect(cat.value)}
                  className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium border transition-all cursor-pointer ${
                    formData.category === cat.value
                      ? "bg-amber-600 text-white border-amber-600 shadow-sm"
                      : theme.categoryInactive
                  }`}
                >
                  <span className="text-[11px]">{cat.icon}</span>
                  {cat.label}
                </button>
              ))}
            </div>

            {errors.category && (
              <span className="text-red-400 text-[11px]">
                {errors.category}
              </span>
            )}
          </div>

          {/* Exam dropdown */}
          {formData.category === "MCA Entrance Prep" && (
            <div className="flex flex-col gap-1">
              <select
                className={selectCls}
                value={formData.exam}
                onChange={handleExamChange}
              >
                <option value="">Select Exam</option>
                {exams.map((exam) => (
                  <option key={exam.title} value={exam.title}>
                    {exam.title}
                  </option>
                ))}
              </select>

              {errors.exam && (
                <span className="text-red-400 text-[11px]">
                  {errors.exam}
                </span>
              )}
            </div>
          )}

          {/* Message */}
          <div className="flex flex-col gap-1">
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows={2}
              className={`w-full border px-2.5 py-1.5 rounded-lg text-[12px] focus:outline-none focus:border-amber-400 transition resize-none ${theme.textarea}`}
              placeholder="Anything specific you'd like help with? (optional)"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-amber-600 text-white rounded-xl py-2 hover:bg-amber-700 transition cursor-pointer text-[12px] sm:text-[13px] font-semibold mt-0.5"
          >
            Submit →
          </button>

        </form>
      </div>
    </div>
  );
}

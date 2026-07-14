/**
 * Log Interaction Page
 * Two modes: Structured Form (Mode 1) and AI Conversation (Mode 2)
 * Toggle between modes using a tab switcher
 * Mode 1: Traditional form with all interaction fields
 * Mode 2: Natural language AI chat that extracts data
 */
import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { createInteraction, fetchInteractions } from "../redux/slices/interactionsSlice";
import { clearChat, clearExtractedData } from "../redux/slices/chatSlice";
import { toast } from "react-toastify";
import ChatPanel from "../components/chat/ChatPanel";
import {
  HiOutlineDocumentText,
  HiOutlineChatBubbleLeftRight,
  HiOutlineCalendarDays,
  HiOutlineClock,
  HiOutlineTag,
  HiOutlinePaperClip,
  HiOutlineCheck,
  HiOutlineUserCircle,
} from "react-icons/hi2";
import {
  PRODUCTS,
  INTERACTION_TYPES,
  SPECIALTIES,
} from "../utils/helpers";

const LogInteraction = () => {
  const [mode, setMode] = useState("form");
  const [formData, setFormData] = useState({
    doctor_name: "",
    specialty: "",
    hospital: "",
    interaction_date: new Date().toISOString().split("T")[0],
    interaction_type: "In-person",
    duration: "30 min",
    products_discussed: [],
    doctor_feedback: "",
    notes: "",
    follow_up_date: "",
    attachments: [],
  });
  const [errors, setErrors] = useState({});

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading } = useSelector((state) => state.interactions);
  const { user } = useSelector((state) => state.auth);

  useEffect(() => {
    return () => {
      dispatch(clearChat());
      dispatch(clearExtractedData());
    };
  }, [dispatch]);

  // Handle form field changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: null }));
  };

  // Handle multi-select product chips
  const toggleProduct = (product) => {
    setFormData((prev) => {
      const exists = prev.products_discussed.includes(product);
      return {
        ...prev,
        products_discussed: exists
          ? prev.products_discussed.filter((p) => p !== product)
          : [...prev.products_discussed, product],
      };
    });
  };

  // Validate required fields
  const validateForm = () => {
    const newErrors = {};
    if (!formData.doctor_name.trim())
      newErrors.doctor_name = "Doctor name is required";
    if (!formData.interaction_date)
      newErrors.interaction_date = "Date is required";
    if (!formData.interaction_type)
      newErrors.interaction_type = "Type is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Submit form
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    try {
      await dispatch(createInteraction(formData)).unwrap();
      toast.success("Interaction logged successfully!");
      navigate("/");
    } catch (err) {
      toast.error(err || "Failed to log interaction.");
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Log Interaction</h1>
        <p className="text-sm text-gray-500 mt-1">
          Record your doctor interaction using a form or AI chat.
        </p>
      </div>

      {/* Mode toggle */}
      <div className="flex items-center bg-gray-100 rounded-xl p-1 w-fit">
        <button
          onClick={() => setMode("form")}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium transition-all ${
            mode === "form"
              ? "bg-white text-primary-700 shadow-sm"
              : "text-gray-500 hover:text-gray-700"
          }`}
        >
          <HiOutlineDocumentText className="w-4 h-4" />
          Structured Form
        </button>
        <button
          onClick={() => setMode("ai")}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium transition-all ${
            mode === "ai"
              ? "bg-white text-primary-700 shadow-sm"
              : "text-gray-500 hover:text-gray-700"
          }`}
        >
          <HiOutlineChatBubbleLeftRight className="w-4 h-4" />
          AI Conversation
          <span className="text-[10px] bg-primary-100 text-primary-700 px-1.5 py-0.5 rounded-full font-semibold">
            AI
          </span>
        </button>
      </div>

      {/* MODE 1: Structured Form */}
      {mode === "form" && (
        <form onSubmit={handleSubmit}>
          <div className="card space-y-6">
            {/* Doctor info section */}
            <div>
              <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wider mb-4 flex items-center gap-2">
                <HiOutlineUserCircle className="w-4 h-4" />
                Doctor Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="label">Doctor Name *</label>
                  <input
                    type="text"
                    name="doctor_name"
                    value={formData.doctor_name}
                    onChange={handleChange}
                    className={`input-field ${errors.doctor_name ? "border-red-300" : ""}`}
                    placeholder="Dr. Name"
                  />
                  {errors.doctor_name && (
                    <p className="text-red-500 text-xs mt-1">{errors.doctor_name}</p>
                  )}
                </div>
                <div>
                  <label className="label">Specialty</label>
                  <select
                    name="specialty"
                    value={formData.specialty}
                    onChange={handleChange}
                    className="input-field"
                  >
                    <option value="">Select specialty</option>
                    {SPECIALTIES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="md:col-span-2">
                  <label className="label">Hospital / Clinic</label>
                  <input
                    type="text"
                    name="hospital"
                    value={formData.hospital}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="Hospital or clinic name"
                  />
                </div>
              </div>
            </div>

            {/* Interaction details */}
            <div className="border-t border-gray-100 pt-6">
              <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wider mb-4 flex items-center gap-2">
                <HiOutlineDocumentText className="w-4 h-4" />
                Interaction Details
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="label">Date *</label>
                  <input
                    type="date"
                    name="interaction_date"
                    value={formData.interaction_date}
                    onChange={handleChange}
                    className={`input-field ${errors.interaction_date ? "border-red-300" : ""}`}
                  />
                </div>
                <div>
                  <label className="label">Type *</label>
                  <select
                    name="interaction_type"
                    value={formData.interaction_type}
                    onChange={handleChange}
                    className={`input-field ${errors.interaction_type ? "border-red-300" : ""}`}
                  >
                    {INTERACTION_TYPES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="label">Duration</label>
                  <select
                    name="duration"
                    value={formData.duration}
                    onChange={handleChange}
                    className="input-field"
                  >
                    <option value="15 min">15 min</option>
                    <option value="30 min">30 min</option>
                    <option value="45 min">45 min</option>
                    <option value="60 min">60 min</option>
                    <option value="90 min">90 min</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Products discussed */}
            <div className="border-t border-gray-100 pt-6">
              <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wider mb-4 flex items-center gap-2">
                <HiOutlineTag className="w-4 h-4" />
                Products Discussed
              </h3>
              <div className="flex flex-wrap gap-2">
                {PRODUCTS.map((product) => (
                  <button
                    key={product}
                    type="button"
                    onClick={() => toggleProduct(product)}
                    className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all border ${
                      formData.products_discussed.includes(product)
                        ? "bg-primary-100 border-primary-300 text-primary-700"
                        : "bg-gray-50 border-gray-200 text-gray-600 hover:border-gray-300"
                    }`}
                  >
                    {formData.products_discussed.includes(product) && (
                      <HiOutlineCheck className="w-3 h-3 inline mr-1" />
                    )}
                    {product}
                  </button>
                ))}
              </div>
            </div>

            {/* Feedback and notes */}
            <div className="border-t border-gray-100 pt-6 space-y-4">
              <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wider mb-4">
                Feedback & Notes
              </h3>
              <div>
                <label className="label">Doctor Feedback</label>
                <textarea
                  name="doctor_feedback"
                  value={formData.doctor_feedback}
                  onChange={handleChange}
                  rows={3}
                  className="input-field"
                  placeholder="What did the doctor say? Any concerns or positive feedback..."
                />
              </div>
              <div>
                <label className="label">Additional Notes</label>
                <textarea
                  name="notes"
                  value={formData.notes}
                  onChange={handleChange}
                  rows={3}
                  className="input-field"
                  placeholder="Any additional observations or notes..."
                />
              </div>
            </div>

            {/* Follow-up and attachments */}
            <div className="border-t border-gray-100 pt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="label flex items-center gap-1">
                    <HiOutlineCalendarDays className="w-4 h-4" />
                    Follow-up Date
                  </label>
                  <input
                    type="date"
                    name="follow_up_date"
                    value={formData.follow_up_date}
                    onChange={handleChange}
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="label flex items-center gap-1">
                    <HiOutlinePaperClip className="w-4 h-4" />
                    Attachments
                  </label>
                  <input
                    type="file"
                    multiple
                    className="input-field file:mr-4 file:py-1 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-primary-50 file:text-primary-700 hover:file:bg-primary-100"
                  />
                </div>
              </div>
            </div>

            {/* Submit button */}
            <div className="border-t border-gray-100 pt-6 flex justify-end">
              <button
                type="submit"
                disabled={loading}
                className="btn-primary flex items-center gap-2 px-8"
              >
                {loading ? (
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <HiOutlineCheck className="w-4 h-4" />
                )}
                Save Interaction
              </button>
            </div>
          </div>
        </form>
      )}

      {/* MODE 2: AI Conversation */}
      {mode === "ai" && (
        <div className="card p-0 overflow-hidden" style={{ height: "calc(100vh - 280px)", minHeight: "500px" }}>
          <ChatPanel />
        </div>
      )}
    </div>
  );
};

export default LogInteraction;

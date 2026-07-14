/**
 * Interaction Detail Page
 * Displays full details of a single interaction
 * Supports editing and deletion
 */
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams, useNavigate } from "react-router-dom";
import {
  fetchInteractionById,
  updateInteraction,
  deleteInteraction,
  clearSelectedInteraction,
} from "../redux/slices/interactionsSlice";
import { formatDate, formatDateTime, getInteractionTypeBadge } from "../utils/helpers";
import { PRODUCTS, SPECIALTIES, INTERACTION_TYPES } from "../utils/helpers";
import { toast } from "react-toastify";
import LoadingSpinner from "../components/common/LoadingSpinner";
import {
  HiOutlineArrowLeft,
  HiOutlinePencil,
  HiOutlineTrash,
  HiOutlineCheck,
  HiOutlineCalendarDays,
  HiOutlineClock,
  HiOutlineTag,
} from "react-icons/hi2";

const InteractionDetail = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { selectedItem: interaction, loading } = useSelector(
    (state) => state.interactions
  );
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({});

  useEffect(() => {
    dispatch(fetchInteractionById(id));
    return () => dispatch(clearSelectedInteraction());
  }, [dispatch, id]);

  useEffect(() => {
    if (interaction) setFormData(interaction);
  }, [interaction]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const toggleProduct = (product) => {
    setFormData((prev) => {
      const exists = (prev.products_discussed || []).includes(product);
      return {
        ...prev,
        products_discussed: exists
          ? prev.products_discussed.filter((p) => p !== product)
          : [...(prev.products_discussed || []), product],
      };
    });
  };

  const handleSave = async () => {
    try {
      await dispatch(updateInteraction({ id, data: formData })).unwrap();
      toast.success("Interaction updated!");
      setIsEditing(false);
    } catch (err) {
      toast.error(err || "Failed to update.");
    }
  };

  const handleDelete = async () => {
    if (window.confirm("Are you sure you want to delete this interaction?")) {
      try {
        await dispatch(deleteInteraction(id)).unwrap();
        toast.success("Interaction deleted.");
        navigate("/");
      } catch (err) {
        toast.error(err || "Failed to delete.");
      }
    }
  };

  if (loading || !interaction) return <LoadingSpinner text="Loading interaction..." />;

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate(-1)}
            className="p-2 rounded-xl hover:bg-gray-100 transition-colors"
          >
            <HiOutlineArrowLeft className="w-5 h-5 text-gray-600" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-800">
              {isEditing ? "Edit Interaction" : "Interaction Detail"}
            </h1>
            <p className="text-sm text-gray-500">
              {interaction.doctor_name} - {formatDate(interaction.interaction_date)}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {isEditing ? (
            <>
              <button onClick={handleSave} className="btn-primary flex items-center gap-2">
                <HiOutlineCheck className="w-4 h-4" /> Save
              </button>
              <button onClick={() => setIsEditing(false)} className="btn-secondary">
                Cancel
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => setIsEditing(true)}
                className="btn-secondary flex items-center gap-2"
              >
                <HiOutlinePencil className="w-4 h-4" /> Edit
              </button>
              <button
                onClick={handleDelete}
                className="btn-danger flex items-center gap-2"
              >
                <HiOutlineTrash className="w-4 h-4" /> Delete
              </button>
            </>
          )}
        </div>
      </div>

      {/* Detail card */}
      <div className="card space-y-6">
        {/* Doctor info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="label">Doctor Name</label>
            {isEditing ? (
              <input
                name="doctor_name"
                value={formData.doctor_name || ""}
                onChange={handleChange}
                className="input-field"
              />
            ) : (
              <p className="text-gray-800 font-medium">{interaction.doctor_name}</p>
            )}
          </div>
          <div>
            <label className="label">Specialty</label>
            {isEditing ? (
              <select
                name="specialty"
                value={formData.specialty || ""}
                onChange={handleChange}
                className="input-field"
              >
                <option value="">Select</option>
                {SPECIALTIES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            ) : (
              <p className="text-gray-800">{interaction.specialty || "N/A"}</p>
            )}
          </div>
          <div>
            <label className="label">Hospital / Clinic</label>
            {isEditing ? (
              <input
                name="hospital"
                value={formData.hospital || ""}
                onChange={handleChange}
                className="input-field"
              />
            ) : (
              <p className="text-gray-800">{interaction.hospital || "N/A"}</p>
            )}
          </div>
          <div>
            <label className="label">Interaction Type</label>
            {isEditing ? (
              <select
                name="interaction_type"
                value={formData.interaction_type || ""}
                onChange={handleChange}
                className="input-field"
              >
                {INTERACTION_TYPES.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            ) : (
              <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${getInteractionTypeBadge(interaction.interaction_type)}`}>
                {interaction.interaction_type}
              </span>
            )}
          </div>
          <div>
            <label className="label flex items-center gap-1">
              <HiOutlineCalendarDays className="w-4 h-4" /> Date
            </label>
            <p className="text-gray-800">{formatDate(interaction.interaction_date)}</p>
          </div>
          <div>
            <label className="label flex items-center gap-1">
              <HiOutlineClock className="w-4 h-4" /> Duration
            </label>
            <p className="text-gray-800">{interaction.duration || "N/A"}</p>
          </div>
        </div>

        {/* Products */}
        <div className="border-t border-gray-100 pt-4">
          <label className="label flex items-center gap-1">
            <HiOutlineTag className="w-4 h-4" /> Products Discussed
          </label>
          {isEditing ? (
            <div className="flex flex-wrap gap-2 mt-2">
              {PRODUCTS.map((product) => (
                <button
                  key={product}
                  type="button"
                  onClick={() => toggleProduct(product)}
                  className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all border ${
                    (formData.products_discussed || []).includes(product)
                      ? "bg-primary-100 border-primary-300 text-primary-700"
                      : "bg-gray-50 border-gray-200 text-gray-600"
                  }`}
                >
                  {product}
                </button>
              ))}
            </div>
          ) : (
            <div className="flex flex-wrap gap-2 mt-1">
              {(interaction.products_discussed || []).map((p) => (
                <span key={p} className="bg-primary-50 text-primary-700 px-3 py-1 rounded-full text-sm font-medium">
                  {p}
                </span>
              ))}
              {(!interaction.products_discussed || interaction.products_discussed.length === 0) && (
                <p className="text-gray-500 text-sm">No products listed</p>
              )}
            </div>
          )}
        </div>

        {/* Feedback & Notes */}
        <div className="border-t border-gray-100 pt-4 space-y-4">
          <div>
            <label className="label">Doctor Feedback</label>
            {isEditing ? (
              <textarea
                name="doctor_feedback"
                value={formData.doctor_feedback || ""}
                onChange={handleChange}
                rows={3}
                className="input-field"
              />
            ) : (
              <p className="text-gray-700 text-sm bg-gray-50 rounded-xl p-4">
                {interaction.doctor_feedback || "No feedback recorded"}
              </p>
            )}
          </div>
          <div>
            <label className="label">Notes</label>
            {isEditing ? (
              <textarea
                name="notes"
                value={formData.notes || ""}
                onChange={handleChange}
                rows={3}
                className="input-field"
              />
            ) : (
              <p className="text-gray-700 text-sm bg-gray-50 rounded-xl p-4">
                {interaction.notes || "No notes"}
              </p>
            )}
          </div>
        </div>

        {/* Follow-up */}
        <div className="border-t border-gray-100 pt-4">
          <label className="label">Follow-up Date</label>
          <p className="text-gray-800">
            {interaction.follow_up_date
              ? formatDate(interaction.follow_up_date)
              : "No follow-up scheduled"}
          </p>
        </div>
      </div>
    </div>
  );
};

export default InteractionDetail;

/**
 * ExtractedDataCard Component
 * Displays AI-extracted data from natural language input
 * Allows user to review, confirm, or discard the extracted data
 */
import { formatDate } from "../../utils/helpers";
import {
  HiOutlineCheck,
  HiOutlineXMark,
  HiOutlineUser,
  HiOutlineCalendarDays,
  HiOutlineChatBubbleLeftRight,
  HiOutlineLightBulb,
} from "react-icons/hi2";

const ExtractedDataCard = ({ data, summary, suggestedAction, onConfirm, onDiscard }) => {
  return (
    <div className="bg-white border-2 border-primary-200 rounded-2xl p-5 space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <HiOutlineChatBubbleLeftRight className="w-5 h-5 text-primary-600" />
          <h4 className="font-semibold text-gray-800">Extracted Data</h4>
        </div>
        <span className="text-xs bg-primary-50 text-primary-600 px-2 py-1 rounded-full font-medium">
          AI Generated
        </span>
      </div>

      {/* Extracted fields */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="flex items-start gap-2">
          <HiOutlineUser className="w-4 h-4 text-gray-400 mt-0.5" />
          <div>
            <p className="text-xs text-gray-500">Doctor</p>
            <p className="text-sm font-medium text-gray-800">
              {data.doctor_name || "Not detected"}
            </p>
          </div>
        </div>
        <div>
          <p className="text-xs text-gray-500">Specialty</p>
          <p className="text-sm font-medium text-gray-800">
            {data.specialty || "Not detected"}
          </p>
        </div>
        <div>
          <p className="text-xs text-gray-500">Interaction Type</p>
          <p className="text-sm font-medium text-gray-800">
            {data.interaction_type || "Not detected"}
          </p>
        </div>
        <div>
          <p className="text-xs text-gray-500">Products Discussed</p>
          <p className="text-sm font-medium text-gray-800">
            {data.products_discussed?.length > 0
              ? data.products_discussed.join(", ")
              : "None detected"}
          </p>
        </div>
        <div className="sm:col-span-2">
          <p className="text-xs text-gray-500">Doctor Feedback</p>
          <p className="text-sm font-medium text-gray-800">
            {data.doctor_feedback || "Not detected"}
          </p>
        </div>
        <div>
          <HiOutlineCalendarDays className="w-4 h-4 text-gray-400 inline mr-1" />
          <span className="text-xs text-gray-500">Follow-up Date</span>
          <p className="text-sm font-medium text-gray-800">
            {data.follow_up_date ? formatDate(data.follow_up_date) : "Not set"}
          </p>
        </div>
      </div>

      {/* Summary */}
      {summary && (
        <div className="bg-gray-50 rounded-xl p-3">
          <p className="text-xs font-medium text-gray-500 mb-1">Summary</p>
          <p className="text-sm text-gray-700">{summary}</p>
        </div>
      )}

      {/* Suggested Action */}
      {suggestedAction && (
        <div className="bg-primary-50 rounded-xl p-3 flex items-start gap-2">
          <HiOutlineLightBulb className="w-4 h-4 text-primary-600 mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-xs font-medium text-primary-600 mb-0.5">
              Suggested Action
            </p>
            <p className="text-sm text-primary-800">{suggestedAction}</p>
          </div>
        </div>
      )}

      {/* Action buttons */}
      <div className="flex items-center gap-3 pt-2">
        <button onClick={onConfirm} className="btn-primary flex items-center gap-2">
          <HiOutlineCheck className="w-4 h-4" />
          Confirm & Save
        </button>
        <button onClick={onDiscard} className="btn-secondary flex items-center gap-2">
          <HiOutlineXMark className="w-4 h-4" />
          Discard
        </button>
      </div>
    </div>
  );
};

export default ExtractedDataCard;

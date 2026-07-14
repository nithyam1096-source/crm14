/**
 * ChatPanel Component
 * AI conversation panel for Mode 2 interaction logging
 * Displays chat messages, handles input, and shows extracted data
 */
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addUserMessage,
  sendMessage,
  clearChat,
  clearExtractedData,
} from "../../redux/slices/chatSlice";
import { createInteraction } from "../../redux/slices/interactionsSlice";
import { toast } from "react-toastify";
import {
  HiOutlinePaperAirplane,
  HiOutlineSparkles,
  HiOutlineCheck,
  HiOutlineArrowPath,
  HiOutlineXMark,
} from "react-icons/hi2";
import ExtractedDataCard from "./ExtractedDataCard";
import LoadingSpinner from "../common/LoadingSpinner";

const ChatPanel = () => {
  const [input, setInput] = useState("");
  const dispatch = useDispatch();
  const { messages, extractedData, summary, suggestedAction, loading, error } =
    useSelector((state) => state.chat);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = input.trim();
    setInput("");
    dispatch(addUserMessage(userMessage));
    await dispatch(sendMessage(userMessage));
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleConfirmSave = async () => {
    if (!extractedData) return;

    try {
      await dispatch(
        createInteraction({
          doctor_name: extractedData.doctor_name || "",
          specialty: extractedData.specialty || "",
          hospital: extractedData.hospital || "",
          interaction_date: extractedData.interaction_date || new Date().toISOString(),
          interaction_type: extractedData.interaction_type || "In-person",
          duration: extractedData.duration || "30 min",
          products_discussed: extractedData.products_discussed || [],
          doctor_feedback: extractedData.doctor_feedback || "",
          notes: summary || "",
          follow_up_date: extractedData.follow_up_date || null,
        })
      ).unwrap();

      toast.success("Interaction saved successfully!");
      dispatch(clearChat());
      dispatch(clearExtractedData());
    } catch (err) {
      toast.error(err || "Failed to save interaction.");
    }
  };

  const handleDiscard = () => {
    dispatch(clearExtractedData());
    toast.info("Extracted data discarded.");
  };

  return (
    <div className="flex flex-col h-full">
      {/* Chat messages area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full text-center">
            <div className="w-16 h-16 bg-primary-50 rounded-2xl flex items-center justify-center mb-4">
              <HiOutlineSparkles className="w-8 h-8 text-primary-500" />
            </div>
            <h3 className="text-lg font-semibold text-gray-700 mb-2">
              AI Interaction Logger
            </h3>
            <p className="text-sm text-gray-500 max-w-md">
              Describe your interaction naturally. The AI will extract doctor
              name, products, feedback, and suggest follow-ups.
            </p>
            <div className="mt-6 p-4 bg-gray-50 rounded-xl max-w-md text-left">
              <p className="text-xs font-medium text-gray-500 mb-2">Try saying:</p>
              <p className="text-sm text-gray-600 italic">
                "I met Dr. Ravi today. We discussed CardioPlus. He requested
                clinical trial evidence and asked me to follow up next Tuesday."
              </p>
            </div>
          </div>
        )}

        {messages.map((msg, index) => (
          <div
            key={index}
            className={`flex ${
              msg.role === "user" ? "justify-end" : "justify-start"
            }`}
          >
            <div
              className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                msg.role === "user"
                  ? "bg-primary-600 text-white"
                  : "bg-gray-100 text-gray-800"
              }`}
            >
              {msg.role === "bot" ? (
                <div className="text-sm whitespace-pre-wrap font-mono text-xs">
                  {msg.content}
                </div>
              ) : (
                <p className="text-sm">{msg.content}</p>
              )}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex justify-start">
            <div className="bg-gray-100 rounded-2xl px-4 py-3">
              <LoadingSpinner size="sm" text="Extracting data..." />
            </div>
          </div>
        )}

        {/* Extracted data card */}
        {extractedData && !loading && (
          <ExtractedDataCard
            data={extractedData}
            summary={summary}
            suggestedAction={suggestedAction}
            onConfirm={handleConfirmSave}
            onDiscard={handleDiscard}
          />
        )}
      </div>

      {/* Input area */}
      <div className="border-t border-gray-100 p-4 bg-white">
        <div className="flex items-end gap-3">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Describe your doctor interaction..."
            rows={1}
            className="input-field resize-none flex-1"
            style={{ minHeight: "44px", maxHeight: "120px" }}
          />
          <button
            onClick={handleSend}
            disabled={!input.trim() || loading}
            className="btn-primary p-3 flex-shrink-0"
          >
            <HiOutlinePaperAirplane className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatPanel;

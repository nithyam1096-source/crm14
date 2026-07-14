/**
 * EmptyState Component
 * Displayed when no data is available
 */
import { HiOutlineDocumentText } from "react-icons/hi2";

const EmptyState = ({ title = "No data", description = "Nothing to show yet." }) => {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mb-4">
        <HiOutlineDocumentText className="w-8 h-8 text-gray-400" />
      </div>
      <h3 className="text-lg font-semibold text-gray-700 mb-1">{title}</h3>
      <p className="text-sm text-gray-500 max-w-sm">{description}</p>
    </div>
  );
};

export default EmptyState;

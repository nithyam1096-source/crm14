/**
 * HCP List Page
 * Displays all Healthcare Professionals in a searchable table
 * Allows searching and filtering by specialty
 */
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchInteractions } from "../redux/slices/interactionsSlice";
import { Link } from "react-router-dom";
import { formatDate, getInitials, truncateText } from "../utils/helpers";
import { SPECIALTIES } from "../utils/helpers";
import LoadingSpinner from "../components/common/LoadingSpinner";
import EmptyState from "../components/common/EmptyState";
import {
  HiOutlineMagnifyingGlass,
  HiOutlinePlus,
  HiOutlineEye,
} from "react-icons/hi2";

const HCPList = () => {
  const dispatch = useDispatch();
  const { items: interactions, loading } = useSelector(
    (state) => state.interactions
  );
  const [searchTerm, setSearchTerm] = useState("");
  const [filterSpecialty, setFilterSpecialty] = useState("");

  useEffect(() => {
    dispatch(fetchInteractions({ limit: 100 }));
  }, [dispatch]);

  // Derive unique HCPs from interactions
  const hcpMap = new Map();
  interactions.forEach((i) => {
    const key = i.doctor_name;
    if (!hcpMap.has(key)) {
      hcpMap.set(key, {
        name: i.doctor_name,
        specialty: i.specialty,
        hospital: i.hospital,
        lastInteraction: i.interaction_date,
        interactionCount: 1,
        lastInteractionId: i.id,
        products: i.products_discussed || [],
      });
    } else {
      const hcp = hcpMap.get(key);
      hcp.interactionCount += 1;
      if (new Date(i.interaction_date) > new Date(hcp.lastInteraction)) {
        hcp.lastInteraction = i.interaction_date;
        hcp.lastInteractionId = i.id;
      }
      hcp.products = [...new Set([...hcp.products, ...(i.products_discussed || [])])];
    }
  });

  let hcps = Array.from(hcpMap.values());

  // Filter by search and specialty
  if (searchTerm) {
    const term = searchTerm.toLowerCase();
    hcps = hcps.filter(
      (h) =>
        h.name.toLowerCase().includes(term) ||
        (h.hospital || "").toLowerCase().includes(term)
    );
  }
  if (filterSpecialty) {
    hcps = hcps.filter((h) => h.specialty === filterSpecialty);
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">HCP Directory</h1>
          <p className="text-sm text-gray-500 mt-1">
            {hcps.length} healthcare professional{hcps.length !== 1 ? "s" : ""} in your network
          </p>
        </div>
        <Link to="/log-interaction" className="btn-primary flex items-center gap-2">
          <HiOutlinePlus className="w-4 h-4" />
          Add Interaction
        </Link>
      </div>

      {/* Search and filter */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
        <div className="relative flex-1 w-full sm:max-w-sm">
          <HiOutlineMagnifyingGlass className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search doctors..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input-field pl-9"
          />
        </div>
        <select
          value={filterSpecialty}
          onChange={(e) => setFilterSpecialty(e.target.value)}
          className="input-field w-full sm:w-auto"
        >
          <option value="">All Specialties</option>
          {SPECIALTIES.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </div>

      {/* HCP cards */}
      {loading ? (
        <LoadingSpinner text="Loading HCPs..." />
      ) : hcps.length === 0 ? (
        <EmptyState
          title="No HCPs found"
          description="Start logging interactions to build your HCP directory."
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {hcps.map((hcp) => (
            <div key={hcp.name} className="card-hover">
              <div className="flex items-start gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-primary-400 to-healthcare-accent rounded-xl flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-semibold text-sm">
                    {getInitials(hcp.name)}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-gray-800 truncate">{hcp.name}</h3>
                  <p className="text-sm text-gray-500">{hcp.specialty || "N/A"}</p>
                  <p className="text-xs text-gray-400 truncate">{hcp.hospital || "N/A"}</p>
                </div>
              </div>
              <div className="mt-4 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-500">Interactions</span>
                  <span className="font-semibold text-gray-800">{hcp.interactionCount}</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-500">Last Visit</span>
                  <span className="text-gray-700">{formatDate(hcp.lastInteraction)}</span>
                </div>
                {hcp.products.length > 0 && (
                  <div className="flex flex-wrap gap-1 mt-2">
                    {hcp.products.slice(0, 3).map((p) => (
                      <span key={p} className="bg-primary-50 text-primary-700 px-2 py-0.5 rounded-full text-[10px] font-medium">
                        {p}
                      </span>
                    ))}
                    {hcp.products.length > 3 && (
                      <span className="text-xs text-gray-400">+{hcp.products.length - 3} more</span>
                    )}
                  </div>
                )}
              </div>
              <div className="mt-4 pt-3 border-t border-gray-100">
                <Link
                  to={`/interactions/${hcp.lastInteractionId}`}
                  className="text-xs text-primary-600 hover:text-primary-700 font-medium flex items-center gap-1"
                >
                  <HiOutlineEye className="w-3 h-3" />
                  View Last Interaction
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default HCPList;

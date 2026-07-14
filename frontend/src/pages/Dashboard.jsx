/**
 * Dashboard Page
 * Main landing page with statistics, recent interactions, and quick actions
 * Displays KPIs: total interactions, HCPs met, follow-ups pending, products discussed
 */
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchInteractions } from "../redux/slices/interactionsSlice";
import { Link } from "react-router-dom";
import StatCard from "../components/common/StatCard";
import EmptyState from "../components/common/EmptyState";
import LoadingSpinner from "../components/common/LoadingSpinner";
import { formatDate, truncateText, getInteractionTypeBadge } from "../utils/helpers";
import {
  HiOutlineDocumentText,
  HiOutlineUsers,
  HiOutlineCalendarDays,
  HiOutlinePlus,
  HiOutlineArrowRight,
  HiOutlineChartBar,
} from "react-icons/hi2";

const Dashboard = () => {
  const dispatch = useDispatch();
  const { items: interactions, totalCount, loading } = useSelector(
    (state) => state.interactions
  );

  useEffect(() => {
    dispatch(fetchInteractions({ limit: 5 }));
  }, [dispatch]);

  // Compute stats from interactions
  const uniqueDoctors = new Set(interactions.map((i) => i.doctor_name)).size;
  const pendingFollowups = interactions.filter(
    (i) => i.follow_up_date && new Date(i.follow_up_date) > new Date()
  ).length;
  const uniqueProducts = new Set(
    interactions.flatMap((i) => i.products_discussed || [])
  ).size;

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
          <p className="text-sm text-gray-500 mt-1">
            Welcome back! Here's your interaction overview.
          </p>
        </div>
        <Link to="/log-interaction" className="btn-primary flex items-center gap-2">
          <HiOutlinePlus className="w-4 h-4" />
          Log Interaction
        </Link>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Interactions"
          value={totalCount || interactions.length}
          icon={HiOutlineDocumentText}
          color="primary"
          trend="up"
          trendValue="12%"
        />
        <StatCard
          title="HCPs Met"
          value={uniqueDoctors || 0}
          icon={HiOutlineUsers}
          color="green"
          trend="up"
          trendValue="8%"
        />
        <StatCard
          title="Pending Follow-ups"
          value={pendingFollowups}
          icon={HiOutlineCalendarDays}
          color="orange"
        />
        <StatCard
          title="Products Discussed"
          value={uniqueProducts}
          icon={HiOutlineChartBar}
          color="purple"
          trend="up"
          trendValue="3%"
        />
      </div>

      {/* Recent interactions */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-800">
            Recent Interactions
          </h2>
          <Link
            to="/hcps"
            className="text-sm text-primary-600 hover:text-primary-700 flex items-center gap-1"
          >
            View All <HiOutlineArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {loading ? (
          <LoadingSpinner text="Loading interactions..." />
        ) : interactions.length === 0 ? (
          <EmptyState
            title="No interactions yet"
            description="Start by logging your first doctor interaction."
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider pb-3">
                    Doctor
                  </th>
                  <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider pb-3">
                    Type
                  </th>
                  <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider pb-3">
                    Products
                  </th>
                  <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider pb-3">
                    Date
                  </th>
                  <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider pb-3">
                    Notes
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {interactions.map((interaction) => (
                  <tr
                    key={interaction.id}
                    className="hover:bg-gray-50 transition-colors"
                  >
                    <td className="py-3">
                      <div>
                        <p className="text-sm font-medium text-gray-800">
                          {interaction.doctor_name}
                        </p>
                        <p className="text-xs text-gray-500">
                          {interaction.specialty || "N/A"}
                        </p>
                      </div>
                    </td>
                    <td className="py-3">
                      <span
                        className={`text-xs font-medium px-2.5 py-1 rounded-full ${getInteractionTypeBadge(
                          interaction.interaction_type
                        )}`}
                      >
                        {interaction.interaction_type}
                      </span>
                    </td>
                    <td className="py-3">
                      <p className="text-sm text-gray-600">
                        {(interaction.products_discussed || []).join(", ") ||
                          "None"}
                      </p>
                    </td>
                    <td className="py-3">
                      <p className="text-sm text-gray-600">
                        {formatDate(interaction.interaction_date)}
                      </p>
                    </td>
                    <td className="py-3">
                      <p className="text-sm text-gray-600 max-w-[200px] truncate">
                        {truncateText(interaction.notes || interaction.doctor_feedback, 60)}
                      </p>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;

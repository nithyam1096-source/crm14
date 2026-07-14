/**
 * StatCard Component
 * Displays a single statistic on the dashboard with icon and trend
 */
const StatCard = ({ title, value, icon: Icon, color = "primary", trend, trendValue }) => {
  const colorClasses = {
    primary: "bg-primary-50 text-primary-600",
    green: "bg-green-50 text-green-600",
    purple: "bg-purple-50 text-purple-600",
    orange: "bg-orange-50 text-orange-600",
    blue: "bg-blue-50 text-blue-600",
  };

  return (
    <div className="card-hover">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500 mb-1">{title}</p>
          <p className="text-3xl font-bold text-gray-800">{value}</p>
          {trendValue && (
            <p
              className={`text-xs font-medium mt-2 ${
                trend === "up" ? "text-green-600" : "text-red-500"
              }`}
            >
              {trend === "up" ? "+" : ""}
              {trendValue} from last month
            </p>
          )}
        </div>
        <div className={`p-3 rounded-2xl ${colorClasses[color]}`}>
          <Icon className="w-6 h-6" />
        </div>
      </div>
    </div>
  );
};

export default StatCard;

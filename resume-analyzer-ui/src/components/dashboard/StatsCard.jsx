const StatsCard = ({ title, value, color }) => {
  return (
    <div className="bg-white rounded-2xl shadow-md p-6">

      <div
        className={`w-12 h-12 rounded-xl ${color} mb-4`}
      ></div>

      <h3 className="text-gray-500">
        {title}
      </h3>

      <p className="text-3xl font-bold mt-2">
        {value}
      </p>

    </div>
  );
};

export default StatsCard;
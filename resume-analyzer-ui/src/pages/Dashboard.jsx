import DashboardLayout from "../layouts/DashboardLayout";
import WelcomeCard from "../components/dashboard/WelcomeCard";
import StatsCard from "../components/dashboard/StatsCard";
import { useEffect, useState } from "react";
import { getDashboardData } from "../api/dashboardApi";

const Dashboard = () => {

  const [dashboard, setDashboard] = useState({
    totalResumes: 0,
    averageScore: 0,
    highestScore: 0,
  });

  useEffect(() => {

    const loadDashboard = async () => {
      try {
        const data = await getDashboardData();
        setDashboard(data);
      } catch (error) {
        console.error(error);
      }
    };

    loadDashboard();

  }, []);

  return (

    <DashboardLayout>

      <WelcomeCard />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">

        <StatsCard
          title="Total Resumes"
          value={dashboard.totalResumes}
          color="bg-blue-500"
        />

        <StatsCard
          title="Average Score"
          value={`${dashboard.averageScore}%`}
          color="bg-green-500"
        />

        <StatsCard
          title="Highest Score"
          value={`${dashboard.highestScore}%`}
          color="bg-orange-500"
        />

      </div>

    </DashboardLayout>

  );
};

export default Dashboard;
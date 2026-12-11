import SummaryCard from "../../components/dashboard/SummaryCard";
import Header from "../../components/global/Header";

import { RiMegaphone2Fill } from "react-icons/ri";
import { MdInsertChart } from "react-icons/md";
import { AiFillMessage } from "react-icons/ai";
import { HiUsers } from "react-icons/hi";
import ProjectOverview from "../../components/projects/ProjectOverview";
import ImpressionsChart from "../../components/dashboard/ImpressionsChart";
import ChartHeader from "../../components/dashboard/chartHeader";
import FollowersChart from "../../components/dashboard/followersChart";
import TopPerformingTable from "../../components/dashboard/topPerformingTable";
import ProfileAvatar from "../../components/dashboard/profileAvatar";
import WeekCalendar from "../../components/dashboard/weekCalendar";

const DashboardPage = () => {
  return (
    <div className="grid grid-cols-8 gap-4 h-screen p-4">
      <section className="col-span-6">
        <Header
          title="Welcome back, Tosin!"
          description="Hope you're having a great day!"
        />
        <div className="grid grid-cols-4 gap-4 mt-6">
          <SummaryCard
            title="Posts"
            value={10}
            lastmonthvalue={5}
            icon={<RiMegaphone2Fill size={20} />}
            color="text-orange-500"
            bgColor="bg-orange-100"
          />
          <SummaryCard
            title="Impressions"
            value={18}
            lastmonthvalue={16}
            icon={<MdInsertChart size={20} />}
            color="text-blue-300"
            bgColor="bg-blue-100"
          />
          <SummaryCard
            title="Engagement"
            value={46}
            lastmonthvalue={55}
            icon={<AiFillMessage size={20} />}
            color="text-purple-500"
            bgColor="bg-purple-100"
          />
          <SummaryCard
            title="Followers"
            value={308}
            lastmonthvalue={305}
            icon={<HiUsers size={20} />}
            color="text-green-500"
            bgColor="bg-green-100"
          />
        </div>

        <div className="grid grid-cols-12 gap-4 mt-4 h-50">
          <section className="col-span-9 flex flex-col justify-between">
            <h1 className="font-semibold text-lg">Projects Overview</h1>
            <ProjectOverview />
          </section>
          {/* Followerd Chart */}
          <section className="col-span-3 bg-gray-100 rounded-xl flex flex-col py-3">
            <div className="w-full h-10 flex flex-col">
              <h1 className="font-semibold text-lg text-center">Followers</h1>
              <FollowersChart />
            </div>
          </section>
        </div>

        <div className="grid grid-cols-2 gap-8 mt-4 h-70">
          {/*Impression charts*/}
          <section className="col-span-1 py-4 flex flex-col gap-4">
            <ChartHeader />
            <ImpressionsChart />
          </section>
          {/* */}
          <section className="col-span-1 rounded-xl py-4 flex flex-col gap-10">
            <h1 className="font-semibold text-lg">Top performing posts</h1>
            <TopPerformingTable />
          </section>
        </div>
      </section>
      <section className="col-span-2 bg-gray-100 rounded-xl p-6 flex flex-col gap-4">
        <ProfileAvatar />
        <WeekCalendar />
      </section>
    </div>
  );
};

export default DashboardPage;

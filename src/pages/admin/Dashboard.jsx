import React, { useEffect, useState } from "react";
import Title from "../../components/admin/Title";
import Loading from '../../components/Loading'
import {
  ChartLineIcon,
  CircleDollarSignIcon,
  PlayCircleIcon,
  StarIcon,
  UserIcon,
} from "lucide-react";
import { dummyDashboardData } from "../../assets/assets";
import BlurCircle from "../../components/BlurCircle";

const Dashboard = () => {
  const currrency = import.meta.env.VITE_CURRENCY;
  const [dashboardData, setDashboardData] = useState({
    totalBookings: 0,
    totalRevenue: 0,
    activeShows: [],
    totalUser: 0,
  });

  const [loading, setLoading] = useState(true);

  const dashboardCards = [
    {
      title: "Total Bookings",
      value: dashboardData.totalBookings || "0",
      icon: ChartLineIcon,
    },
    {
      title: "Total Revenue",
      value: currrency + dashboardData.totalRevenue || "0",
      icon: CircleDollarSignIcon,
    },
    {
      title: "Active Shows",
      value: dashboardData.activeShows.length || "0",
      icon: PlayCircleIcon,
    },
    {
      title: "Total Users",
      value: dashboardData.totalUser || "0",
      icon: UserIcon,
    },
  ];

  const fetchDashboardData = () => {
    setDashboardData(dummyDashboardData);
    setLoading(false);
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  return !loading ? (
    <>
      <Title first="Admin" second="Dashboard" />

      <div className="relative flex flex-wrap gap-8 mt-4  ">
        <BlurCircle top="-100px" left="0" />
        <div className="flex flex-wrap gap-4 w-full ">
          {dashboardCards.map((show, index) => (
            <div
              key={index}
              className="flex items-center justify-between px-4 py-3 bg-primary/10 border border-primary/20 rounded-md max-w-50 w-full"
            >
              <div className="">
                <h1 className="text-sm">{show.title}</h1>
                <p className="text-xl font-medium mt-1">{show.value}</p>
              </div>
              <show.icon className="w-5 h-5" />
            </div>
          ))}
        </div>
        <p className="mt-10 text-lg font-medium">Active Shows</p>
        <div className="relative flex flex-wrap gap-6 mt-4 max-w-5xl">
          <BlurCircle top="100px" left="-10%" />
          {dashboardData.activeShows.map((show) => (
            <div
              key={show._id}
              className="w-55 rounded-lg overflow-hidden h-fullpb-3 bg-primary/10 border border-
            border-primary/20 hover:-translate-y-1 transition duration-300 "
            >
              <img
                src={show.movie.poster_path}
                alt=""
                className="h-60 w-full object-cover cursor-pointer"
              />
              <div className="flex items-center justify-between px-2">
                <p className="font-medium p-2 truncate">
                  {currrency} {show.showPrice}
                </p>
                <p className="flex- items-center gap-1 text-sm text-gray-300 mt-1 pr-1">
                  <StarIcon className="w-4 h-4 text-primary fill-primary" />
                  {show.movie.vote_average.toFixed(1)}
                </p>
              </div>
              <p className="px-2 py-2 text-sm text-gray-300 ">
                {show.showDateTime}
              </p>
            </div>
          ))}
        </div>
      </div>
    </>
  ) : <Loading/>
};

export default Dashboard;

/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import Link from "next/link";
import {
  Add,
  RocketLaunch,
  Search,
  AccessTime,
  BarChart,
  FilterList,
  Folder,
  AccessTimeFilled,
  CheckCircle,
  InsertChartOutlined,
  AssignmentTurnedIn,
  AttachFile,
} from "@mui/icons-material";
import {
  Card,
  CardContent,
  Box,
  Typography,
  Avatar,
  InputAdornment,
  TextField,
  Skeleton,
} from "@mui/material";
import { useEffect, useState } from "react";
import Image from "next/image";

import InsertCommentIcon from "@mui/icons-material/InsertComment";

const cardUsers = [
  {
    id: 1,
    avatar:
      "https://images.unsplash.com/photo-1499714608240-22fc6ad53fb2?ixlib=rb-1.2.1&auto=format&fit=crop&w=76&q=80",
  },
  {
    id: 2,
    avatar:
      "https://images.unsplash.com/photo-1502767089025-6572583495b0?ixlib=rb-1.2.1&auto=format&fit=crop&w=76&q=80",
  },
  {
    id: 3,
    avatar:
      "https://images.unsplash.com/photo-1502767089025-6572583495b0?ixlib=rb-1.2.1&auto=format&fit=crop&w=76&q=80",
  },
  {
    id: 4,
    avatar:
      "https://images.unsplash.com/photo-1502767089025-6572583495b0?ixlib=rb-1.2.1&auto=format&fit=crop&w=76&q=80",
  },
  {
    id: 5,
    avatar:
      "https://images.unsplash.com/photo-1502767089025-6572583495b0?ixlib=rb-1.2.1&auto=format&fit=crop&w=76&q=80",
  },
  {
    id: 6,
    avatar:
      "https://images.unsplash.com/photo-1502767089025-6572583495b0?ixlib=rb-1.2.1&auto=format&fit=crop&w=76&q=80",
  },
];

const projectStats = [
  {
    label: " Proects",
    value: 24,
    icon: <Folder className="w-4 h-4 text-blue-600" />,
  },
  {
    label: "Active ",
    value: 8,
    icon: <AccessTime className="w-4 h-4 text-yellow-600" />,
  },
  {
    label: "Completed ",
    value: 12,
    icon: <CheckCircle className="w-4 h-4 text-green-600" />,
  },
  {
    label: "Pending ",
    value: 4,
    icon: <BarChart className="w-4 h-4 text-purple-600" />,
  },
];
const companySections = [
  {
    id: 1,
    category: "HR",
    icon: <Folder className="w-4 h-4 text-blue-600" />,
  },
  {
    id: 2,
    category: "IT",
    icon: <Folder className="w-4 h-4 text-blue-600" />,
  },
  {
    id: 3,
    category: "accounting",
    icon: <Folder className="w-4 h-4 text-blue-600" />,
  },
  {
    id: 4,
    category: "IT",
    icon: <Folder className="w-4 h-4 text-blue-600" />,
  },
  {
    id: 5,
    category: "IT",
    icon: <Folder className="w-4 h-4 text-blue-600" />,
  },
];

// 🧱 Example boards data
const boards = [
  {
    id: 1,
    title: "UI Design",
    description: "Create wireframes and style guide",
    color: "bg-blue-500",
    status: "active",
    teams: "IT",
    project_logo: "/project.png",

    created_at: "2025-09-01",
    ended_at: "2025-09-15",
  },
  {
    id: 2,
    title: "Frontend Development",
    description: "Implement dashboard components",
    color: "bg-green-500",
    status: "completed",
    teams: "IT",
    project_logo: "/project.png",
    created_at: "2025-09-05",
    ended_at: "2025-09-20",
  },
  {
    id: 3,
    title: "Backend API",
    description: "Set up Laravel API endpoints",
    color: "bg-yellow-500",
    status: "pending",
    teams: "IT",
    project_logo: "/project.png",

    created_at: "2025-09-10",
    ended_at: "2025-09-25",
  },
];
const cards = [
  {
    title: "Total Boards",
    value: boards.length,
    icon: <AssignmentTurnedIn />,
    color: "primary.main",
    bg: "rgba(33, 150, 243, 0.1)",
  },
  {
    title: "Recent Activity",
    value: "5 updates",
    icon: <AccessTimeFilled />,
    color: "purple.main",
    bg: "rgba(168, 85, 247, 0.2)",
  },
  {
    title: "Performance",
    value: "+12%",
    icon: <AccessTimeFilled />,
    color: "success.main",
    bg: "rgba(34, 197, 94, 0.2)",
  },
  {
    title: "Boost",
    value: "Rocket Mode",
    icon: <RocketLaunch />,
    color: "primary.main",
    bg: "rgba(59, 130, 246, 0.2)",
  },
  {
    title: "Another Boost",
    value: "Rocket Mode",
    icon: <RocketLaunch />,
    color: "primary.main",
    bg: "rgba(59, 130, 246, 0.2)",
  },
];

const Projects = () => {
  const [visibleCount, setVisibleCount] = useState(6); // show first 6 initially
  const [loading, setLoading] = useState(true);
  const handleShowMore = () => setVisibleCount((prev) => prev + 6);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);
  return (
    <div className="min-h-screen ">
      <main className="container mx-auto px-4 py-8 sm:py-8">
        {/* Header */}
        <Box mb={4} sx={{ ml: { sm: 2 } }}>
          {loading ? (
            <>
              <Skeleton variant="text" width={220} height={40} />
              <Skeleton variant="text" width={180} height={28} />
            </>
          ) : (
            <>
              <Typography
                variant="h4"
                fontWeight="bold"
                color="text.primary"
                gutterBottom
              >
                Welcome back 👋
              </Typography>
              <Typography variant="body1" color="text.secondary">
                Here is your dashboard
              </Typography>
            </>
          )}
        </Box>

        {/* Stats cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4 mb-8">
          {(loading ? Array.from({ length: 5 }) : cards).map(
            (card: any, index: number) => (
              <Card
                key={index}
                elevation={2}
                sx={{
                  borderRadius: 3,
                  "&:hover": { boxShadow: 6 },
                  transition: "all 0.2s ease",
                }}
              >
                <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
                  <Box
                    display="flex"
                    alignItems="center"
                    justifyContent="space-between"
                  >
                    <Box>
                      {loading ? (
                        <>
                          <Skeleton variant="text" width={80} height={22} />
                          <Skeleton variant="text" width={60} height={30} />
                        </>
                      ) : (
                        <>
                          <Typography
                            variant="body2"
                            color="text.secondary"
                            fontWeight={500}
                            gutterBottom
                          >
                            {card.title}
                          </Typography>
                          <Typography
                            variant="h6"
                            fontWeight={700}
                            color="text.primary"
                          >
                            {card.value}
                          </Typography>
                        </>
                      )}
                    </Box>

                    {loading ? (
                      <Skeleton
                        variant="circular"
                        width={40}
                        height={40}
                        animation="wave"
                      />
                    ) : (
                      <Avatar
                        sx={{
                          bgcolor: card.bg,
                          color: card.color,
                          width: 40,
                          height: 40,
                          borderRadius: 2,
                        }}
                      >
                        {card.icon}
                      </Avatar>
                    )}
                  </Box>
                </CardContent>
              </Card>
            )
          )}
        </div>

        <div className="flex items-center justify-between  w-full">
          <div className="flex items-center">
            {/* Filter Icon */}
            <div className="bg-gray-100 p-2 rounded-full">
              <FilterList className="w-5 h-5" />
            </div>

            {/* Stats */}
            {(loading
              ? Array.from({ length: visibleCount })
              : projectStats.slice(0, visibleCount)
            ).map((stat: any, index: number) => (
              <div
                key={index}
                className="flex items-center justify-between rounded-lg space-x-5 p-1 m-3 border border-gray-200 bg-white hover:cursor-pointer hover:bg-gray-100 transition-colors"
              >
                {loading ? (
                  <>
                    <div className="flex items-center gap-2">
                      <Skeleton variant="circular" width={24} height={24} />
                      <Skeleton variant="text" width={60} height={20} />
                    </div>
                    <Skeleton variant="text" width={30} height={20} />
                  </>
                ) : (
                  <>
                    <div className="flex items-center gap-2">
                      {stat.icon}
                      <span className="text-sm text-gray-700">
                        {stat.label}
                      </span>
                    </div>
                    <span className="text-sm font-bold text-gray-900">
                      {stat.value}
                    </span>
                  </>
                )}
              </div>
            ))}
          </div>

          {/* Search Bar */}
          <Box sx={{ position: "relative", m: 3, width: 300 }}>
            {loading ? (
              <Skeleton
                variant="rectangular"
                height={40}
                animation="wave"
                sx={{ borderRadius: 3, width: 300 }}
              />
            ) : (
              <TextField
                id="search"
                placeholder="Search"
                variant="outlined"
                size="small"
                fullWidth
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Search style={{ color: "#6B7280" }} />
                    </InputAdornment>
                  ),
                }}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: 3,
                    bgcolor: "background.paper",
                  },
                  "& input": {
                    pl: 0.5,
                  },
                }}
              />
            )}
          </Box>
        </div>

        <div>
          {/* Section Header */}
          <div className="flex items-start space-y-3 mb-3 mt-4">
            {loading ? (
              <Skeleton
                variant="text"
                width={160}
                height={40}
                animation="wave"
                sx={{ borderRadius: 2 }}
              />
            ) : (
              <h1 className="text-2xl font-bold text-gray-900  mb-2  p-2">
                Department
              </h1>
            )}
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4 rounded-xl p-4 mb-8">
            {(loading ? Array.from({ length: 5 }) : companySections)
              .slice(0, visibleCount)
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              .map((section: any, index: number) => (
                <div
                  key={index}
                  className="flex   rounded-lg space-x-1 p-1 m-3 border hover:cursor-pointer border-gray-200 bg-white hover:bg-gray-100 transition-colors"
                >
                  {loading ? (
                    <>
                      <Skeleton
                        variant="circular"
                        width={30}
                        height={30}
                        animation="wave"
                      />
                      <Skeleton
                        variant="text"
                        width={80}
                        height={25}
                        animation="wave"
                        sx={{ borderRadius: 1 }}
                      />
                    </>
                  ) : (
                    <div className="flex text-start justify-start items-start gap-2">
                      {section.icon}
                      {section.category}
                    </div>
                  )}
                </div>
              ))}
          </div>
        </div>

        {/* Boards Display */}
        <div className="flex items-start space-y-3 mb-3 mt-4">
          {loading ? (
            <Skeleton
              variant="text"
              width={160}
              height={40}
              animation="wave"
              sx={{ borderRadius: 2 }}
            />
          ) : (
            <h1 className="text-2xl font-bold text-gray-900  mb-2  p-2">
              Projects
            </h1>
          )}
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {(loading
            ? Array.from({ length: visibleCount })
            : boards.slice(0, visibleCount)
          )
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            .map((board: any, index: number) =>
              loading ? (
                <Card
                  key={index}
                  sx={{
                    borderRadius: 3,
                    boxShadow: 2,
                    height: "90%",
                  }}
                >
                  <CardContent>
                    {/* Title Skeleton */}
                    <Skeleton
                      variant="text"
                      width="70%"
                      height={28}
                      animation="wave"
                    />
                    <Skeleton
                      variant="text"
                      width="50%"
                      height={20}
                      animation="wave"
                    />
                  </CardContent>

                  <CardContent>
                    {/* Status Skeleton */}
                    <Skeleton
                      variant="rounded"
                      width={80}
                      height={28}
                      animation="wave"
                      sx={{ borderRadius: 2 }}
                    />
                  </CardContent>

                  <CardContent>
                    {/* Date Skeleton */}
                    <Skeleton
                      variant="text"
                      width="40%"
                      height={20}
                      animation="wave"
                    />
                  </CardContent>

                  <CardContent>
                    {/* Users + Actions Skeleton */}
                    <div className="flex justify-between items-center">
                      <div className="flex space-x-2">
                        {Array.from({ length: 3 }).map((_, i) => (
                          <Skeleton
                            key={i}
                            variant="circular"
                            width={35}
                            height={35}
                            animation="wave"
                          />
                        ))}
                      </div>
                      <Skeleton
                        variant="rounded"
                        width={60}
                        height={25}
                        animation="wave"
                      />
                    </div>
                  </CardContent>
                </Card>
              ) : (
                <Link href={`/boards/${board.id}`} key={board.id}>
                  <Card
                    sx={{
                      borderRadius: 3,
                      boxShadow: 3,
                      transition: "all 0.2s ease",
                      "&:hover": { boxShadow: 6 },
                      height: "90%",
                    }}
                    className="cursor-pointer relative"
                  >
                    {/* Header */}
                    <CardContent className="flex justify-between mt-1 ">
                      <h1 className="text-lg font-semibold text-gray-900">
                        {board.title}
                      </h1>
                      <div className="flex justify-center items-center gap-1">
                        <InsertChartOutlined />
                        <div className="w-6 h-6 flex text-white items-center justify-center bg-green-400 rounded-full border-2 border-white text-sm">
                          2
                        </div>
                      </div>
                    </CardContent>

                    {/* Status */}
                    <CardContent>
                      <div className="rounded-xl hover:bg-gray-200 bg-gray-100 border border-gray-200 text-sm font-medium text-gray-600 px-2 w-fit">
                        {board.status}
                      </div>
                    </CardContent>

                    {/* Date */}
                    <CardContent>
                      <div className="flex justify-between ">
                        <p className="text-sm mt-3 text-gray-600 text-start">
                          {board.created_at}
                          {board.ended_at && ` - ${board.ended_at}`}
                        </p>
                        <div className="">
                          <Image
                            src={board.project_logo}
                            width={50}
                            height={50}
                            alt={""}
                          />
                        </div>
                      </div>
                    </CardContent>

                    {/* Footer */}
                    <CardContent className="flex items-center justify-between mb-3">
                      <div className="flex">
                        <div className="flex -space-x-4">
                          {cardUsers.slice(0, 3).map((user: any) => (
                            <Image
                              key={user.id}
                              src={user.avatar}
                              width={35}
                              height={35}
                              alt="avatar"
                              className="h-9 w-9 rounded-full border-2 border-white object-cover bg-gray-200"
                            />
                          ))}
                          {cardUsers.length > 3 && (
                            <div className="h-9 w-9 flex items-center  justify-center text-sm font-semibold text-gray-800 bg-gray-300 border-2 border-white rounded-full">
                              +{cardUsers.length - 3}
                            </div>
                          )}
                        </div>
                        <Add
                          sx={{ ml: 1, height: 30, width: 30 }}
                          className="text-white bg-green-500 rounded-full p-1 hover:bg-green-600 transition-colors"
                        />
                      </div>

                      <div className="flex gap-2">
                        <AttachFile className="text-gray-400 hover:text-gray-600 transition-colors" />
                        <div className="pr-2">
                          <div className="flex justify-center text-white mt-1 rounded-full w-5 h-5 bg-green-400 items-center">
                            3
                          </div>
                        </div>
                        <InsertCommentIcon className="text-gray-400 hover:text-gray-600 transition-colors" />
                        <div className="pr-2">
                          <div className="flex justify-center mt-1 rounded-full text-white w-5 h-5 bg-green-400 items-center">
                            3
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              )
            )}

          {/* Add New Card */}
          {loading ? (
            <Card
              sx={{
                borderRadius: 3,
                border: "2px dashed #D1D5DB",
                height: "100%",
              }}
              className="mt-4"
            >
              <CardContent className="p-4 sm:p-6 flex-col items-center justify-center h-full min-h-[200px]">
                <Skeleton
                  variant="circular"
                  width={60}
                  height={60}
                  animation="wave"
                  sx={{ mx: "auto", borderRadius: 2 }}
                />
              </CardContent>
            </Card>
          ) : (
            <Card className="mt-4 cursor-pointer border-dashed border-2 border-gray-300 hover:shadow-lg transition-shadow group">
              <CardContent className="p-4 sm:p-6 flex-col items-center justify-center h-full min-h-[200px]">
                <p className="text-sm sm:text-base flex items-center justify-center">
                  <Add className="h-10 w-10 rounded-lg bg-gray-200 flex mb-2 items-center justify-center" />
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </main>
    </div>
  );
};

export default Projects;

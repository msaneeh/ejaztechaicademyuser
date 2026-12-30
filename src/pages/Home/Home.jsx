
import { useAuth } from "@/hooks/useAuth";

import {
  recentCourses,
  stats,
  continueCourse,
  recommendedCourses,
} from "@/mockData/homeData";

// Components

import HomeHeader from "@/components/Home/HomeHeader";
import WhereYouLeft from "@/components/Home/WhereYouLeft";
import HomeStat from "@/components/Home/HomeStat";
import RecentCouses from "@/components/Home/RecentCouses";
import RecommendedCourses from "@/components/Home/RecommendedCourses";

const Home = () => {
  const { user } = useAuth();
  const firstName = (user?.name || "Student").split(" ")[0];

  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
  });

  return (
    <div className="space-y-12">
      
      <HomeHeader day={today} name={firstName} />

      <WhereYouLeft course={continueCourse} /> 

      <HomeStat sta={stats} />

      <RecentCouses rectCourses={recentCourses} />

      <RecommendedCourses recCourses={recommendedCourses} />
    </div>
  );
}



export default Home;
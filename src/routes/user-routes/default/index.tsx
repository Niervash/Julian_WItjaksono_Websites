import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { CVPages, LandingPages, PPTPages } from "../../../pages/user-pages";
import { ProjectDetailPage } from "../../../component";

const UsersRoute = () => {
  const location = useLocation();
  return (
    <>
      <Routes location={location} key={location.pathname}>
        <Route index element={<Navigate to="/home" replace />} />
        <Route path="/home" element={<LandingPages />} />
        <Route path="/cv" element={<CVPages />} />
        <Route path="/portfolio-ppt" element={<PPTPages />} />
        <Route path="/projects/:id" element={<ProjectDetailPage />} />
      </Routes>
    </>
  );
};
export default UsersRoute;

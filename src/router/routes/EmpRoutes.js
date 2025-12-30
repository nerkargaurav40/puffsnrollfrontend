import { lazy } from "react";

const AttendanceManagement = lazy(() =>
  import("../../views/components/employee/attendance/index")
);

const AddAttendance = lazy(() =>
  import("../../views/components/employee/attendance/add")
);

const EmpRoutes = [
  {
    path: "emp/attendance",
    element: <AttendanceManagement />,
    meta: {
      action: "read",
      resource: "attendance-manage",
    },
  },
  {
    path: "emp/attendance/add",
    element: <AddAttendance />,
    meta: {
      action: "read",
      resource: "attendance-manage",
    },
  },
];

export default EmpRoutes;

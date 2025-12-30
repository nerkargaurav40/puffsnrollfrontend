// ** Navigation imports
import apps from "./apps";
import pages from "./pages";
import forms from "./forms";
import tables from "./tables";
import others from "./others";
import charts from "./charts";
import dashboards from "./dashboards";
import uiElements from "./ui-elements";

//* admin /
import admin from "./admin";
import outlet from "./outlet";
import accountent from "./accountent";
import production from "./production";
import attendance from "./attendance";

// ** Merge & Export
// export default [...dashboards, ...admin, ...apps, ...pages, ...uiElements, ...forms, ...tables, ...charts, ...others]
export default [
  ...admin,
  ...outlet,
  ...production,
  ...accountent,
  ...attendance,
];

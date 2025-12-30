import {
  outletAbility,
  adminAbility,
  productionAbility,
  accountentAbility,
  empAbility,
} from "./abilityAccess";

const userType = {
  1: adminAbility, //* "Admin"
  2: productionAbility, //* "Production"
  3: accountentAbility, //* "Account"
  4: outletAbility, //* "Outlet"
  5: empAbility, //* "Store"
};
const useType = {
  1: "Admin",
  2: "Production",
  3: "Account",
  4: "Outlet",
  5: "Employee",
};
export default (role) => {
  return userType[role];
};

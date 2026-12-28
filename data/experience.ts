import { roles } from "@/lib/career";
export const experiences = roles.map(({company,title,dates,intro}) => ({
  company, role:title, period:dates, focus:intro
}));

import { awards } from "@/data/journey";
import { roles, studyLinks, workLinks } from "@/lib/career";
export const impactMetrics = [
  {value:roles.length,suffix:"",label:"industry roles including internship"},
  {value:workLinks.length,suffix:"",label:"selected independent projects"},
  {value:studyLinks.length,suffix:"",label:"independent case studies"},
  {value:awards.length,suffix:"",label:"Volkswagen recognitions"}
];

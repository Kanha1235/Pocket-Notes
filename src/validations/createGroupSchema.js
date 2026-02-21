import * as Yup from "yup";

export const createGroupSchema = Yup.object({
  groupName: Yup.string()
    .trim()
    .required("Group name is required")
    .min(3, "Group name must be at least 3 characters")
    .max(30, "Group name must not exceed 30 characters"),

  color: Yup.string()
    .required("Please select a colour")
});

export type FieldType = "text" | "email" | "tel" | "date";

export interface FormFieldConfig {
  name: string;
  label: string;
  type: FieldType;
  required?: boolean;
  pattern?: RegExp;
  errorMessage?: string;
}

export const userFormConfig: FormFieldConfig[] = [
  {
    name: "firstName",
    label: "First Name",
    type: "text",
    required: true,
    pattern: /^[A-Za-z]+$/,
    errorMessage: "Only letters allowed"
  },
  {
    name: "lastName",
    label: "Last Name",
    type: "text",
    required: true
  },
  {
    name: "email",
    label: "Email Address",
    type: "email",
    required: true
  },
  {
    name: "phone",
    label: "Phone Number",
    type: "tel",
    required: true,
    pattern: /^[0-9]{10}$/,
    errorMessage: "Phone number must be 10 digits"
  }
];
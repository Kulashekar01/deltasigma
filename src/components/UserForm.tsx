import { useState, useEffect } from "react";
import { Box, Button, TextField, Typography } from "@mui/material";
import { userFormConfig } from "../config/userFormConfig";
import type { User } from "../types/user";

interface Props {
  onSubmit: (data: User) => void;
  initialData?: User;
}

const EMPTY_FORM: User = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
};

const UserForm = ({ onSubmit, initialData }: Props) => {
  const [formData, setFormData] = useState<User>(initialData || EMPTY_FORM);

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};

    userFormConfig.forEach((field) => {
      const value = (formData as any)[field.name];

      if (field.required && !value) {
        newErrors[field.name] = `${field.label} is required`;
      }

      if (field.pattern && value && !field.pattern.test(value)) {
        newErrors[field.name] =
          field.errorMessage || `${field.label} is invalid`;
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(formData);

      if (!initialData) {
        setFormData(EMPTY_FORM);
      }

      setErrors({});
    }
  };

  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    } else {
        setFormData(EMPTY_FORM)
    }
  }, [initialData]);

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ maxWidth: 400 }}>
      <Typography variant="h6" mb={2}>
        {initialData ? "Edit User" : "Add User"}
      </Typography>

      {userFormConfig.map((field) => (
        <TextField
          key={field.name}
          fullWidth
          margin="normal"
          label={field.label}
          type={field.type}
          value={(formData as any)[field.name]}
          onChange={(e) => handleChange(field.name, e.target.value)}
          error={!!errors[field.name]}
          helperText={errors[field.name]}
          required={field.required}
        />
      ))}

      <Button type="submit" variant="contained" fullWidth sx={{ mt: 2 }}>
        {initialData ? "Update User" : "Add User"}
      </Button>
    </Box>
  );
};

export default UserForm;
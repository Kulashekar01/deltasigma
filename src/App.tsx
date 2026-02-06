import { Container, Box, CircularProgress, Alert } from "@mui/material";
import UserForm from "./components/UserForm";
import UserList from "./components/UserList";
import { useUsers } from "./hooks/useUsers";
import type { User } from "./types/user";
import { useState } from "react";

function App() {
  const { users, loading, error, addUser, editUser, removeUser } = useUsers();
  const [editingUser, setEditingUser] = useState<User | null>(null);

  const handleSubmitUser = (user: User) => {
    if (editingUser && editingUser.id) {
      // UPDATE
      editUser(editingUser.id, user);
      setEditingUser(null);
    } else {
      // CREATE
      addUser(user);
    }
  };

  return (
    <Container maxWidth="md">
      {/* FORM SECTION */}
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        minHeight="60vh"
      >
        <UserForm
          onSubmit={handleSubmitUser}
          initialData={editingUser ?? undefined}
        />
      </Box>

      {/* LIST SECTION */}
      <Box mt={4}>
        {loading && <CircularProgress />}
        {error && <Alert severity="error">{error}</Alert>}

        {!loading && (
          <UserList
            users={users}
            onEdit={(user) => setEditingUser(user)}
            onDelete={removeUser}
          />
        )}
      </Box>
    </Container>
  );
}

export default App;

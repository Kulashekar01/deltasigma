import { Container, Box } from "@mui/material";
import UserForm from "./components/UserForm";
import type { User } from "./types/user";

function App() {
  const handleCreateUser = (user: User) => {
    console.log("User submitted:", user);
  };

  return (
    <Container maxWidth="sm">
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        minHeight="100vh"
      >
        <UserForm onSubmit={handleCreateUser} />
      </Box>
    </Container>
  );
}

export default App;
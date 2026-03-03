import { Box, Flex, Heading, Button } from "@chakra-ui/react";
import { Link, Outlet, useNavigate } from "react-router-dom";

const MainLayout = () => {
  const navigate = useNavigate();
  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <Flex minH="100vh">
      <Box w="200px" bg="gray.100" p={4}>
        <Heading size="sm" mb={4}>
          PSLMS
        </Heading>
        <Box as={Link} to="/members" display="block" mb={2}>
          Members
        </Box>
        <Box as={Link} to="/members" display="block" mb={2}>
          Savings (select member)
        </Box>
        {/* other links will go here */}
      </Box>
      <Box flex="1">
        <Flex justify="space-between" align="center" p={4} bg="gray.50">
          <Heading size="md">Dashboard</Heading>
          <Button size="sm" onClick={handleLogout}>
            Log out
          </Button>
        </Flex>
        <Box p={4}>
          <Outlet />
        </Box>
      </Box>
    </Flex>
  );
};

export default MainLayout;

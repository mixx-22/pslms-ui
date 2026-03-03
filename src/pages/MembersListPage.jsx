import { useEffect, useState } from "react";
import {
  Box,
  Button,
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  Spinner,
  Text,
} from "@chakra-ui/react";
import { Link } from "react-router-dom";
import { fetchMembers } from "../api/members";

const MembersListPage = () => {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetchMembers();
        setMembers(res.data.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading) return <Spinner />;
  if (error) return <Text color="red.500">{error}</Text>;

  return (
    <Box>
      <Button as={Link} to="/members/new" colorScheme="blue" mb={4}>
        New Member
      </Button>
      <Table variant="simple">
        <Thead>
          <Tr>
            <Th>Member ID</Th>
            <Th>Name</Th>
            <Th>Status</Th>
          </Tr>
        </Thead>
        <Tbody>
          {members.map((m) => (
            <Tr key={m._id} as={Link} to={`/members/${m._id}`}>
              <Td>{m.system?.memberId}</Td>
              <Td>{`${m.personalInfo?.firstName} ${m.personalInfo?.lastName}`}</Td>
              <Td>{m.system?.membershipStatus}</Td>
            </Tr>
          ))}
        </Tbody>
      </Table>
    </Box>
  );
};

export default MembersListPage;

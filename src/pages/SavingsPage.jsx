import { useState, useEffect } from "react";
import {
  Box,
  Heading,
  Text,
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  Spinner,
  Button,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalCloseButton,
  ModalBody,
  ModalFooter,
  FormControl,
  FormLabel,
  Select,
  Input,
  useDisclosure,
} from "@chakra-ui/react";
import { fetchSavings, fetchBalance, addSavings } from "../api/savings";
import { useParams } from "react-router-dom";

const SavingsPage = () => {
  const { id } = useParams(); // assuming member id route param
  const [txs, setTxs] = useState([]);
  const [balance, setBalance] = useState({ fixed: 0, buffer: 0, shared: 0 });
  const [loading, setLoading] = useState(true);
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [newTx, setNewTx] = useState({ type: "FixedCapital", amount: "" });
  const [txLoading, setTxLoading] = useState(false);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const res1 = await fetchSavings(id);
        setTxs(res1.data.data);
        const res2 = await fetchBalance(id);
        setBalance(res2.data.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  const submitTx = async () => {
    setTxLoading(true);
    try {
      await addSavings(id, newTx);
      onClose();
      // reload
      const res1 = await fetchSavings(id);
      setTxs(res1.data.data);
      const res2 = await fetchBalance(id);
      setBalance(res2.data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setTxLoading(false);
    }
  };

  if (loading) return <Spinner />;

  return (
    <Box>
      <Heading size="md">Savings</Heading>
      <Box mt={4}>
        <Text>Fixed Capital: {balance.fixed}</Text>
        <Text>Buffer Capital: {balance.buffer}</Text>
        <Text>Shared Deposit: {balance.shared}</Text>
      </Box>
      <Button mt={4} colorScheme="blue" onClick={onOpen}>
        New Transaction
      </Button>
      <Table variant="simple" mt={4}>
        <Thead>
          <Tr>
            <Th>Date</Th>
            <Th>Type</Th>
            <Th>Amount</Th>
            <Th>Balance After</Th>
          </Tr>
        </Thead>
        <Tbody>
          {txs.map((t) => (
            <Tr key={t._id}>
              <Td>{new Date(t.transactionDate).toLocaleDateString()}</Td>
              <Td>{t.type}</Td>
              <Td>{t.amount}</Td>
              <Td>{t.balanceAfter}</Td>
            </Tr>
          ))}
        </Tbody>
      </Table>

      <Modal isOpen={isOpen} onClose={onClose}>
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>New Savings Transaction</ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <FormControl>
              <FormLabel>Type</FormLabel>
              <Select
                value={newTx.type}
                onChange={(e) =>
                  setNewTx((p) => ({ ...p, type: e.target.value }))
                }
              >
                <option value="FixedCapital">Fixed Capital</option>
                <option value="BufferCapital">Buffer Capital</option>
                <option value="SharedDeposit">Shared Deposit</option>
              </Select>
            </FormControl>
            {newTx.type === "BufferCapital" && (
              <FormControl mt={2}>
                <FormLabel>Direction</FormLabel>
                <Select
                  value={newTx.amount >= 0 ? "deposit" : "withdraw"}
                  onChange={(e) => {
                    const sign = e.target.value === "withdraw" ? -1 : 1;
                    setNewTx((p) => ({
                      ...p,
                      amount: sign * Math.abs(p.amount),
                    }));
                  }}
                >
                  <option value="deposit">Deposit</option>
                  <option value="withdraw">Withdraw</option>
                </Select>
              </FormControl>
            )}
            <FormControl mt={2}>
              <FormLabel>Amount</FormLabel>
              <Input
                type="number"
                value={newTx.amount}
                onChange={(e) =>
                  setNewTx((p) => ({ ...p, amount: e.target.value }))
                }
              />
            </FormControl>
          </ModalBody>
          <ModalFooter>
            <Button onClick={onClose} mr={3}>
              Cancel
            </Button>
            <Button
              colorScheme="green"
              onClick={submitTx}
              isLoading={txLoading}
            >
              Save
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </Box>
  );
};

export default SavingsPage;

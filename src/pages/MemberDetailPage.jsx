import { useState, useEffect } from "react";
import { Box, Spinner, Text, Button, Heading } from "@chakra-ui/react";
import { useParams } from "react-router-dom";
import { fetchMember } from "../api/members";

const MemberDetailPage = () => {
  const { id } = useParams();
  const [member, setMember] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetchMember(id);
        setMember(res.data.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  if (loading) return <Spinner />;
  if (error) return <Text color="red.500">{error}</Text>;

  return (
    <Box>
      <Text fontSize="xl" fontWeight="bold">
        {member.personalInfo.firstName} {member.personalInfo.middleName}{" "}
        {member.personalInfo.lastName}
      </Text>
      <Text>Status: {member.system.membershipStatus}</Text>
      <Text>Member ID: {member.system.memberId}</Text>
      <Box mt={2}>
        <Button
          size="sm"
          colorScheme="blue"
          onClick={() =>
            (window.location.href = `/members/${member._id}/savings`)
          }
        >
          View Savings
        </Button>
      </Box>
      <Box mt={4}>
        <Heading size="md">Personal Information</Heading>
        {member.personalInfo.profilePictureUrl && (
          <Box my={2}>
            <img
              src={member.personalInfo.profilePictureUrl}
              alt="profile"
              width={100}
            />
          </Box>
        )}
        <Text>
          Birth Date:{" "}
          {new Date(member.personalInfo.birthDate).toLocaleDateString()}
        </Text>
        <Text>Birth Place: {member.personalInfo.birthPlace}</Text>
        <Text>Citizenship: {member.personalInfo.citizenship}</Text>
        <Text>Gender: {member.personalInfo.gender}</Text>
        <Text>Home Address: {member.personalInfo.homeAddress}</Text>
        <Text>Home Status: {member.personalInfo.homeStatus}</Text>
        <Text>Civil Status: {member.personalInfo.civilStatus}</Text>
        <Text>TIN: {member.personalInfo.tinNumber}</Text>
        <Text>SSS: {member.personalInfo.sssNumber}</Text>
        <Text>Mobile: {member.personalInfo.mobileNumber}</Text>
        <Text>Email: {member.personalInfo.emailAddress}</Text>
      </Box>
      <Box mt={4}>
        <Heading size="md">Employment Information</Heading>
        <Text>Company: {member.employmentInfo.company}</Text>
        <Text>
          Date Hired:{" "}
          {member.employmentInfo.dateHired
            ? new Date(member.employmentInfo.dateHired).toLocaleDateString()
            : ""}
        </Text>
        <Text>Employment Status: {member.employmentInfo.employmentStatus}</Text>
        <Text>Employee Code: {member.employmentInfo.employeeCode}</Text>
        <Text>Position: {member.employmentInfo.position}</Text>
        <Text>Monthly Salary: {member.employmentInfo.monthlySalary}</Text>
      </Box>
      <Box mt={4}>
        <Heading size="md">Membership Information</Heading>
        <Text>Contribution: {member.membershipInfo.monthlyContribution}</Text>
        <Text>Reason: {member.membershipInfo.reasonForMembership}</Text>
        <Text>
          Other COOP:{" "}
          {member.membershipInfo.otherCoopAssociation ? "Yes" : "No"}
        </Text>
        {member.membershipInfo.otherCoopAssociation && (
          <Text>Details: {member.membershipInfo.otherCoopDetails}</Text>
        )}
        {member.membershipInfo.beneficiaries && (
          <Box mt={2}>
            <Text fontWeight="bold">Beneficiaries:</Text>
            {member.membershipInfo.beneficiaries.map((b, i) => (
              <Text key={i}>
                - {b.name} ({b.relationship})
              </Text>
            ))}
          </Box>
        )}
      </Box>
    </Box>
  );
};

export default MemberDetailPage;

import { useState } from "react";
import {
  Box,
  Button,
  Input,
  FormControl,
  FormLabel,
  Stack,
  Heading,
  Select,
} from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";
import { createMember } from "../api/members";

const initialData = {
  personalInfo: {},
  employmentInfo: {},
  membershipInfo: { beneficiaries: [] },
};

const MemberFormPage = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState(initialData);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleInput = (section, field) => (e) => {
    const value = e.target.type === "file" ? e.target.files[0] : e.target.value;
    if (e.target.type === "file") {
      setFormData((prev) => ({ ...prev, profilePicture: value }));
      setPreview(URL.createObjectURL(e.target.files[0]));
    } else {
      setFormData((prev) => ({
        ...prev,
        [section]: { ...prev[section], [field]: value },
      }));
    }
  };

  const addBeneficiary = () => {
    setFormData((prev) => ({
      ...prev,
      membershipInfo: {
        ...prev.membershipInfo,
        beneficiaries: [
          ...prev.membershipInfo.beneficiaries,
          { name: "", relationship: "" },
        ],
      },
    }));
  };

  const handleBeneficiary = (index, field) => (e) => {
    const newBens = [...formData.membershipInfo.beneficiaries];
    newBens[index][field] = e.target.value;
    setFormData((prev) => ({
      ...prev,
      membershipInfo: { ...prev.membershipInfo, beneficiaries: newBens },
    }));
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const form = new FormData();
      Object.keys(formData).forEach((section) => {
        form.append(section, JSON.stringify(formData[section]));
      });
      if (formData.profilePicture) {
        form.append("profilePicture", formData.profilePicture);
      }
      await createMember(form);
      navigate("/members");
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box maxW="lg" mx="auto" p={6} boxShadow="md" borderRadius="md">
      <Heading mb={6}>New Member ({step}/3)</Heading>
      {step === 1 && (
        <Stack spacing={4}>
          <FormControl isRequired>
            <FormLabel>First Name</FormLabel>
            <Input
              value={formData.personalInfo.firstName || ""}
              onChange={handleInput("personalInfo", "firstName")}
            />
          </FormControl>
          <FormControl>
            <FormLabel>Middle Name</FormLabel>
            <Input
              value={formData.personalInfo.middleName || ""}
              onChange={handleInput("personalInfo", "middleName")}
            />
          </FormControl>
          <FormControl isRequired>
            <FormLabel>Last Name</FormLabel>
            <Input
              value={formData.personalInfo.lastName || ""}
              onChange={handleInput("personalInfo", "lastName")}
            />
          </FormControl>
          <FormControl>
            <FormLabel>Profile Picture</FormLabel>
            <Input
              type="file"
              accept="image/*"
              onChange={handleInput("personalInfo", "profilePicture")}
            />
            {preview && (
              <Box mt={2}>
                <img src={preview} alt="preview" width={100} />
              </Box>
            )}
          </FormControl>
          <FormControl isRequired>
            <FormLabel>Birth Date</FormLabel>
            <Input
              type="date"
              value={formData.personalInfo.birthDate || ""}
              onChange={handleInput("personalInfo", "birthDate")}
            />
          </FormControl>
          <FormControl>
            <FormLabel>Birth Place</FormLabel>
            <Input
              value={formData.personalInfo.birthPlace || ""}
              onChange={handleInput("personalInfo", "birthPlace")}
            />
          </FormControl>
          <FormControl>
            <FormLabel>Citizenship</FormLabel>
            <Input
              value={formData.personalInfo.citizenship || ""}
              onChange={handleInput("personalInfo", "citizenship")}
            />
          </FormControl>
          <FormControl>
            <FormLabel>Gender</FormLabel>
            <Select
              value={formData.personalInfo.gender || ""}
              onChange={handleInput("personalInfo", "gender")}
            >
              <option value="">Select</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </Select>
          </FormControl>
          <FormControl>
            <FormLabel>Home Address</FormLabel>
            <Input
              value={formData.personalInfo.homeAddress || ""}
              onChange={handleInput("personalInfo", "homeAddress")}
            />
          </FormControl>
          <FormControl>
            <FormLabel>Home Status</FormLabel>
            <Select
              value={formData.personalInfo.homeStatus || ""}
              onChange={handleInput("personalInfo", "homeStatus")}
            >
              <option value="">Select</option>
              <option value="Owned">Owned</option>
              <option value="Rented">Rented</option>
            </Select>
          </FormControl>
          <FormControl>
            <FormLabel>Civil Status</FormLabel>
            <Input
              value={formData.personalInfo.civilStatus || ""}
              onChange={handleInput("personalInfo", "civilStatus")}
            />
          </FormControl>
          <FormControl>
            <FormLabel>TIN Number</FormLabel>
            <Input
              value={formData.personalInfo.tinNumber || ""}
              onChange={handleInput("personalInfo", "tinNumber")}
            />
          </FormControl>
          <FormControl>
            <FormLabel>SSS Number</FormLabel>
            <Input
              value={formData.personalInfo.sssNumber || ""}
              onChange={handleInput("personalInfo", "sssNumber")}
            />
          </FormControl>
          <FormControl>
            <FormLabel>Mobile Number</FormLabel>
            <Input
              value={formData.personalInfo.mobileNumber || ""}
              onChange={handleInput("personalInfo", "mobileNumber")}
            />
          </FormControl>
          <FormControl>
            <FormLabel>Email Address</FormLabel>
            <Input
              type="email"
              value={formData.personalInfo.emailAddress || ""}
              onChange={handleInput("personalInfo", "emailAddress")}
            />
          </FormControl>
        </Stack>
      )}
      {step === 2 && (
        <Stack spacing={4}>
          <FormControl>
            <FormLabel>Company</FormLabel>
            <Input
              value={formData.employmentInfo.company || ""}
              onChange={handleInput("employmentInfo", "company")}
            />
          </FormControl>
          <FormControl>
            <FormLabel>Date Hired</FormLabel>
            <Input
              type="date"
              value={formData.employmentInfo.dateHired || ""}
              onChange={handleInput("employmentInfo", "dateHired")}
            />
          </FormControl>
          <FormControl>
            <FormLabel>Employment Status</FormLabel>
            <Input
              value={formData.employmentInfo.employmentStatus || ""}
              onChange={handleInput("employmentInfo", "employmentStatus")}
            />
          </FormControl>
          <FormControl>
            <FormLabel>Employee Code</FormLabel>
            <Input
              value={formData.employmentInfo.employeeCode || ""}
              onChange={handleInput("employmentInfo", "employeeCode")}
            />
          </FormControl>
          <FormControl>
            <FormLabel>Position</FormLabel>
            <Input
              value={formData.employmentInfo.position || ""}
              onChange={handleInput("employmentInfo", "position")}
            />
          </FormControl>
          <FormControl>
            <FormLabel>Monthly Salary</FormLabel>
            <Input
              type="number"
              value={formData.employmentInfo.monthlySalary || ""}
              onChange={handleInput("employmentInfo", "monthlySalary")}
            />
          </FormControl>
        </Stack>
      )}
      {step === 3 && (
        <Stack spacing={4}>
          <FormControl isRequired>
            <FormLabel>Monthly Contribution</FormLabel>
            <Input
              type="number"
              min={0.01}
              value={formData.membershipInfo.monthlyContribution || ""}
              onChange={handleInput("membershipInfo", "monthlyContribution")}
            />
          </FormControl>
          <FormControl>
            <FormLabel>Reason for Membership</FormLabel>
            <Input
              value={formData.membershipInfo.reasonForMembership || ""}
              onChange={handleInput("membershipInfo", "reasonForMembership")}
            />
          </FormControl>
          <FormControl>
            <FormLabel>Other COOP / Association?</FormLabel>
            <Select
              value={
                formData.membershipInfo.otherCoopAssociation ? "yes" : "no"
              }
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  membershipInfo: {
                    ...prev.membershipInfo,
                    otherCoopAssociation: e.target.value === "yes",
                  },
                }))
              }
            >
              <option value="no">No</option>
              <option value="yes">Yes</option>
            </Select>
          </FormControl>
          {formData.membershipInfo.otherCoopAssociation && (
            <FormControl>
              <FormLabel>Details</FormLabel>
              <Input
                value={formData.membershipInfo.otherCoopDetails || ""}
                onChange={handleInput("membershipInfo", "otherCoopDetails")}
              />
            </FormControl>
          )}
          <Button onClick={addBeneficiary}>Add Beneficiary</Button>
          {formData.membershipInfo.beneficiaries.map((b, idx) => (
            <Stack key={idx} spacing={2}>
              <FormControl isRequired>
                <FormLabel>Name</FormLabel>
                <Input
                  value={b.name}
                  onChange={handleBeneficiary(idx, "name")}
                />
              </FormControl>
              <FormControl isRequired>
                <FormLabel>Relationship</FormLabel>
                <Input
                  value={b.relationship}
                  onChange={handleBeneficiary(idx, "relationship")}
                />
              </FormControl>
            </Stack>
          ))}
        </Stack>
      )}

      <Stack direction="row" spacing={4} mt={6}>
        {step > 1 && (
          <Button onClick={() => setStep((s) => s - 1)}>Previous</Button>
        )}
        {step < 3 && (
          <Button colorScheme="blue" onClick={() => setStep((s) => s + 1)}>
            Next
          </Button>
        )}
        {step === 3 && (
          <Button
            colorScheme="green"
            onClick={handleSubmit}
            isLoading={loading}
          >
            Save
          </Button>
        )}
      </Stack>
    </Box>
  );
};

export default MemberFormPage;

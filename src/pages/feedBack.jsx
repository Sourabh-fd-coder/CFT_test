import {
    Button,
    Input,
    Stack,
    FormControl,
    FormLabel,
    FormErrorMessage,
    Textarea,
    InputGroup,
    Icon,
    InputLeftElement,
    InputRightElement,
    Select,
    Text,
    Box,
    Flex
} from "@chakra-ui/react";
import { SearchIcon } from "@chakra-ui/icons";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";


const countryCodes = [
    { code: "1", label: "+1 (USA/Canada)" },
    { code: "44", label: "+44 (UK)" },
    { code: "91", label: "+91 (India)" },
    { code: "61", label: "+61 (Australia)" },
    { code: "81", label: "+81 (Japan)" },
    { code: "86", label: "+86 (China)" },
    { code: "49", label: "+49 (Germany)" },
    { code: "33", label: "+33 (France)" },
    { code: "39", label: "+39 (Italy)" },
    { code: "34", label: "+34 (Spain)" },
    { code: "7", label: "+7 (Russia)" },
    { code: "55", label: "+55 (Brazil)" },
    { code: "27", label: "+27 (South Africa)" },
    { code: "82", label: "+82 (South Korea)" },
    { code: "65", label: "+65 (Singapore)" },
    { code: "60", label: "+60 (Malaysia)" },
    { code: "64", label: "+64 (New Zealand)" },
    { code: "52", label: "+52 (Mexico)" },
    { code: "971", label: "+971 (UAE)" },
    { code: "90", label: "+90 (Turkey)" },
    { code: "20", label: "+20 (Egypt)" },
    { code: "966", label: "+966 (Saudi Arabia)" },
    { code: "62", label: "+62 (Indonesia)" },
    { code: "63", label: "+63 (Philippines)" },
    { code: "94", label: "+94 (Sri Lanka)" },
    { code: "66", label: "+66 (Thailand)" },
    { code: "46", label: "+46 (Sweden)" },
    { code: "31", label: "+31 (Netherlands)" },
    { code: "32", label: "+32 (Belgium)" },
    { code: "41", label: "+41 (Switzerland)" },
    { code: "43", label: "+43 (Austria)" },
    { code: "48", label: "+48 (Poland)" },
    { code: "45", label: "+45 (Denmark)" },
    { code: "351", label: "+351 (Portugal)" },
    { code: "420", label: "+420 (Czech Republic)" },
    { code: "358", label: "+358 (Finland)" },
    { code: "47", label: "+47 (Norway)" },
    { code: "36", label: "+36 (Hungary)" },
    { code: "30", label: "+30 (Greece)" },
    { code: "998", label: "+998 (Uzbekistan)" },
    { code: "964", label: "+964 (Iraq)" },
    { code: "93", label: "+93 (Afghanistan)" },
    { code: "95", label: "+95 (Myanmar)" },
    { code: "880", label: "+880 (Bangladesh)" },
    { code: "373", label: "+373 (Moldova)" },
    { code: "56", label: "+56 (Chile)" },
    { code: "57", label: "+57 (Colombia)" },
    { code: "591", label: "+591 (Bolivia)" },
    { code: "598", label: "+598 (Uruguay)" },
    { code: "54", label: "+54 (Argentina)" },
    { code: "505", label: "+505 (Nicaragua)" },
    { code: "58", label: "+58 (Venezuela)" },
    { code: "507", label: "+507 (Panama)" },
    { code: "509", label: "+509 (Haiti)" },
    { code: "591", label: "+591 (Bolivia)" },
    { code: "53", label: "+53 (Cuba)" },
];

const DomainSelect = ({ register }) => (
    <Select
        {...register("countryCode", { required: "Country code is required" })}
        defaultValue="91"
        size="md"
        fontSize="sm"
    >
        {countryCodes.map((country) => (
            <option key={country.code} value={country.code}>
                + {country.code}
            </option>
        ))}
    </Select>
);

const Index = () => {
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm();

    const onSubmit = (data) => {
        toast.success('form submitted successfully')
        console.log("Form Data:", data);
        reset();
    };

    return (
        <Flex justify="center" align="center" minH="100vh" bg="gray.100">
            <form onSubmit={handleSubmit(onSubmit)}>
                <Stack spacing={4} ml={'50%'} minW="2xl" mt={2} justifySelf="center" >
                    {/* <Text fontSize="2xl" fontWeight={600}>
                            Thank you so much for taking the time!
                        </Text> */}
                    <Text fontSize="lg" fontWeight={400}>
                        Please provide the below details!
                    </Text>

                    <FormControl isInvalid={!!errors.firstName} maxW="md">
                        <FormLabel>First Name</FormLabel>
                        <Input
                            border={"2px solid gray"}
                            placeholder="John"
                            {...register("firstName", { required: "First name is required" })}
                        />
                        <FormErrorMessage>{errors.firstName?.message}</FormErrorMessage>
                    </FormControl>

                    <FormControl isInvalid={!!errors.lastName} maxW="md">
                        <FormLabel>Last Name</FormLabel>
                        <Input
                            border={"2px solid gray"}

                            placeholder="Doe"
                            {...register("lastName", { required: "Last name is required" })}
                        />
                        <FormErrorMessage>{errors.lastName?.message}</FormErrorMessage>
                    </FormControl>

                    <FormControl isInvalid={!!errors.address} maxW="md">
                        <FormLabel>Address</FormLabel>
                        <Textarea
                            border={"2px solid gray"}

                            placeholder="Enter your full postal address"
                            {...register("address", { required: "Address is required" })}
                        />
                        <FormErrorMessage>{errors.address?.message}</FormErrorMessage>
                    </FormControl>

                    <FormControl isInvalid={!!errors.country} maxW="md">
                        <FormLabel>Country</FormLabel>
                        <InputGroup>
                            <Input
                                border={"2px solid gray"}

                                placeholder="Search country"
                                {...register("country", { required: "Country is required" })}
                            />
                            <InputRightElement>
                                <Icon as={SearchIcon} />
                            </InputRightElement>
                        </InputGroup>
                        <FormErrorMessage>{errors.country?.message}</FormErrorMessage>
                    </FormControl>

                    <FormControl isInvalid={!!errors.emailId} maxW="md">
                        <FormLabel>Email ID</FormLabel>
                        <Input
                            border={"2px solid gray"}

                            placeholder="Enter a valid email"
                            {...register("emailId", {
                                required: "Email is required",
                                pattern: {
                                    value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/,
                                    message: "Invalid email format",
                                },
                            })}
                        />
                        <FormErrorMessage>{errors.emailId?.message}</FormErrorMessage>
                    </FormControl>

                    <FormControl isInvalid={!!errors.phoneNumber} maxW="md">
                        <FormLabel>Phone Number</FormLabel>
                        <InputGroup
                            border={"2px solid gray"}
                            borderRadius={'9px '}
                        >
                            <InputLeftElement width="5rem">
                                <DomainSelect register={register} />
                            </InputLeftElement>
                            <Input

                                placeholder="Enter mobile number"
                                {...register("phoneNumber", {
                                    required: "Phone number is required",
                                    pattern: {
                                        value: /^[0-9]{7,10}$/,
                                        message: "Invalid phone number",
                                    },
                                })}
                                pl="6rem"
                            />
                        </InputGroup>
                        <FormErrorMessage>{errors.phoneNumber?.message}</FormErrorMessage>
                    </FormControl>
                    <Button type="submit" colorScheme="teal" maxW={40} mt={3}>
                        Submit Feedback
                    </Button>
                </Stack>
            </form>
        </Flex>
    );
};

export default Index;
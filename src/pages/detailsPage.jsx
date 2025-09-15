import { useParams, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { Box, Image, Text, Button, Flex } from "@chakra-ui/react";
import { formattedDate } from "../utils/date";

const NewsDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { data } = useSelector((state) => state.data);
    const newsItem = data?.find((item) => item.id.toString() === id);
    if (!newsItem) return <Text fontSize="xl" color="red.500">News not found</Text>;
    return (
        <Flex p={4} justify="center" align="center" minH="100vh" bg="gray.100">
            <Box p={6} maxW="600px" bg="blue.50" borderRadius="xl" boxShadow="2xl" textAlign="center">
                <Text fontSize="2xl" fontWeight="bold" color="gray.600">{newsItem.title}</Text>
                <Text color="gray.700" mt={3} fontSize="md">{newsItem.body}</Text>
                <Image
                    src="https://cdn.pixabay.com/photo/2015/04/23/22/00/new-year-background-736885_1280.jpg"
                    alt="News Image"
                    borderRadius="lg"
                    mt={5}
                    boxShadow="md"
                />
                <Text fontSize="xs" textAlign={'start'} mt={2} color="gray.500" fontWeight="bold">{formattedDate}</Text>

                <Flex justify="center" mt={6} gap={4}>
                    <Button colorScheme="blue" onClick={() => navigate("/")}>
                         Back to Home
                    </Button>

                </Flex>
            </Box>
        </Flex>
    );
};

export default NewsDetails;

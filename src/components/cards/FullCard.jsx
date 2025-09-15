import { Box, Text, Image, IconButton, Flex, Stack, Grid } from "@chakra-ui/react";
import { CloseIcon } from "@chakra-ui/icons";
import { useSelector } from "react-redux";
import { formattedDate } from "../../utils/date";
import { useNavigate } from "react-router-dom";

const MainCard = () => {
    const navigate = useNavigate()
    const { data } = useSelector((state) => state.data);
    const handleCardClick = (item) => {
        const url = `/details/${item.id}`;
        navigate(url);
    };
    return (
        <Grid
            templateColumns={{
                base: "repeat(1, 1fr)",
                sm: "repeat(2, 1fr)",
                md: "repeat(2, 1fr)",
                lg: "repeat(3, 1fr)",
            }}
            gap={6}
            w={'97%'}
        >
            {data?.map((item, index) => (
                <Box
                    key={index}
                    bg="blue.50"
                    borderRadius="lg"
                    boxShadow="md"
                    p={2}
                    h={'auto'}
                    border={'1px solid #cccc'}
                    position="relative"
                    m={2}
                    cursor={'pointer'}
                    onClick={() => handleCardClick(item)}
                >
                    <IconButton
                        icon={<CloseIcon />}
                        size="sm"
                        colorScheme="red"
                        position="absolute"
                        top={2}
                        right={2}
                        border="none"
                        variant="ghost"
                        aria-label="Close"
                    />
                    <Stack p={5} spacing={3}>
                        <Text fontWeight="bold" fontSize="lg" noOfLines={1}>
                            {item?.title}
                        </Text>
                        <Text fontSize="sm" color="gray.600" noOfLines={2}>
                            {item?.body}
                        </Text>
                        <Text fontSize="xs" color="gray.500" fontWeight="bold">
                            {formattedDate}
                        </Text>
                        <Image
                            src={'https://media.istockphoto.com/id/1306526412/photo/men-working-in-laptop-at-office.jpg?s=2048x2048&w=is&k=20&c=23hYepSO4mSVETLLk0e-OyXYpfE7ZQH0yeaFn80WG7k='}
                            alt="Card Image"
                            borderRadius="md"
                        />
                    </Stack>
                </Box>
            ))}
        </Grid>
    );
};

export default MainCard;

import { Box, Flex, IconButton, Image, Text, Grid } from "@chakra-ui/react";
import { CloseIcon } from "@chakra-ui/icons";
import { useState } from "react";
import { useSelector } from "react-redux";
import { formattedDate } from "../../utils/date";
import { useNavigate } from "react-router-dom";

const SecondCard = () => {
  const navigate = useNavigate()
  const { data } = useSelector((state) => state.data);
  const handleCardClick = (item) => {
    const url = `/details/${item.id}`;
    navigate(url);
  };
  return (
    <Grid w={'97%'} templateColumns={{ base: "1fr", md: "1fr" }} gap={2}>
      {data?.map((item, index) => (
        <Flex
          key={index}
          bg="blue.50"
          borderRadius="lg"
          border={'1px solid #ccccc'}
          boxShadow="md"
          p={3}
          cursor={'pointer'}
          alignItems="center"
          justifyContent="space-between"
          onClick={() => handleCardClick(item)}
        >
          <Flex alignItems="center">
            <Image src={'https://media.istockphoto.com/id/1306526412/photo/men-working-in-laptop-at-office.jpg?s=2048x2048&w=is&k=20&c=23hYepSO4mSVETLLk0e-OyXYpfE7ZQH0yeaFn80WG7k='} alt="item" boxSize="50px" borderRadius="full" mr={4} />
            <Box>
              <Text fontWeight="bold" fontSize="md" noOfLines={3}>{item?.title}</Text>
              <Text fontSize="sm" color="gray.600" noOfLines={3}>{item?.body}</Text>
              <Text fontSize="xs" color="gray.500" fontWeight="bold">{formattedDate}</Text>
            </Box>
          </Flex>
          <IconButton
            icon={<CloseIcon />}
            size="sm"
            colorScheme="red"
            variant="ghost"
            aria-label="Close"
          />
        </Flex>
      ))}
    </Grid>
  );
};

export default SecondCard;

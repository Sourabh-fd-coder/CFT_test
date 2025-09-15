import { Box, Text, Image, Button, Flex } from "@chakra-ui/react";
import { useDispatch, useSelector } from "react-redux";
import { setIsGridView } from "../../redux/redux-slice/toggleSlice";
import { FiList, FiGrid } from "react-icons/fi";
import { useLocation, useNavigate } from "react-router-dom";

const CustomToggleCard = () => {
    const dispatch = useDispatch();
    const { isGridView } = useSelector((state) => state.toggle);
    const location = useLocation();
    const navigate = useNavigate()
    const isItemDetailsPage = location.pathname !== "/";

    return (
        <Box w={'20%'} display={{ base: "none", xl: "block" }}>
            <Box pos={'fixed'} bg="white.100" boxShadow={'2xl'} p={4} minH="100vh" w={'300px'} display="flex" flexDirection="column" alignItems="center">
                {/* User Profile Section */}
                <Box bg="blue.100" cursor={'pointer'} onClick={()=>navigate('/')} borderRadius="md" boxShadow="md" p={4} display="flex" alignItems="center" w="100%" maxW="350px">
                    <Image
                        src="https://randomuser.me/api/portraits/women/44.jpg"
                        alt="User"
                        borderRadius="full"
                        boxSize="40px"
                        mr={3}
                    />
                    <Box>
                        <Text fontWeight="bold">Hi Reader,</Text>
                        <Text fontSize="sm" color="white.600">Here’s your News!</Text>
                    </Box>
                </Box>
                {!isItemDetailsPage && (
                    <Box bg="blue.100" borderRadius="md" boxShadow="md" p={4} mt={4} w="100%" maxW="350px" textAlign="center">
                        <Text fontWeight="bold">View Toggle</Text>
                        <Flex gap={2} justifyContent="center" alignItems="center" mt={2} bg="white.200" borderRadius="md" p={2}>
                            <Button
                                flex={1}
                                leftIcon={< FiGrid />}
                                border={'1px solid black'}
                                bg={isGridView ? "white" : "transparent"}
                                onClick={() => dispatch(setIsGridView(true))}
                            />
                            <Button
                                flex={1}
                                leftIcon={< FiList />}
                                border={'1px solid black'}
                                bg={!isGridView ? "white" : "transparent"}
                                onClick={() => dispatch(setIsGridView(false))}
                            />
                        </Flex>
                    </Box>
                )}

                <Box bg="blue.100" borderRadius="md" boxShadow="md" p={4} mt={4} w="100%" maxW="350px" textAlign="center">
                    <Text fontWeight="bold">Have a Feedback?</Text>
                    <Button onClick={() => navigate('/feedback')} bg="white" mt={2}>
                        We’re Listening!
                    </Button>
                </Box>
            </Box>
        </Box>
    );
};

export default CustomToggleCard;

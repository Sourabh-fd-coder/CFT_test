import { useEffect, useState } from "react";
import { Box, Flex, Spinner, Center, useBreakpointValue } from "@chakra-ui/react";
import CustomToggleCard from "../components/sidebar/Index";
import { useDispatch, useSelector } from "react-redux";
import AxiosInstance from "../axios/AxiosInstance";
import { setData } from "../redux/redux-slice/dataSlice";
import SecondCard from "../components/cards/SecondCard";
import MainCard from "../components/cards/FullCard";

const NewsDashboard = () => {
    const dispatch = useDispatch();
    const { isGridView } = useSelector((state) => state.toggle);
    const [loading, setLoading] = useState(true);
    const fetchData = async () => {
        try {
            const response = await AxiosInstance.get('/posts');
            if (response.status === 200) {
                dispatch(setData(response.data));
            } else {
                console.log('Something went wrong');
            }
        } catch (error) {
            console.error('Error fetching data:', error);
        }
    };

    useEffect(() => {
        setTimeout(() => {
            fetchData();
            setLoading(false);
        }, 1000);
    }, []);

    return (
        <Flex flexDirection={'row'} w={'100%'} bg={"gray.100"}>
            <Box h={'100vh'} pos={'relative'} left={{ base: "0%", xl: "20%" }} overflow={'auto'} w={{ base: "100%", xl: "80%" }} p={4}>
                {loading ? (
                    <Center h="100vh">
                        <Spinner size="xl" thickness="4px" speed="0.65s" emptyColor="gray.200" color="blue.500" />
                    </Center>
                ) : (
                    isGridView ? <MainCard /> : <SecondCard />
                )}
            </Box>
        </Flex>
    );
};

export default NewsDashboard;

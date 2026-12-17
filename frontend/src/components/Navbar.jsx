import { Container, Button, Flex, HStack, Text} from '@chakra-ui/react'
import { Link } from 'react-router-dom';
import { CiSquarePlus} from "react-icons/ci";
import { FaMoon } from "react-icons/fa";
import { CiSun } from "react-icons/ci";



import React from 'react'

const Navbar = () => {
    // hook from chakra ui

    return (
        <Container maxW={'1140px'} px={4} >
            <Flex
                h={16}
                alighnItems={'center'}
                justifyContent={'space-between'}
                flexDir={{
                    base: 'column',
                    sm: "row"
                }}
            >

                <Text
                    fontSize={{ base: "22px", sm: "28px" }}
                    fontWeight="bold"
                    textTransform="uppercase"
                    textAlign="center"
                    bgGradient="to-r"
                    gradientFrom="cyan.400"
                    gradientTo="blue.500"
                    bgClip="text"

                >
                    <Link to={'/'}>Product Store</Link>

                </Text>

                <HStack spacing={2} alignItems={'center'}>

                    <Link to={'/create'}>
                        <Button>
                            <CiSquarePlus fontSize={20} />
                        </Button>
                    </Link>

                </HStack>

            </Flex>
        </Container>
    )
}

export default Navbar
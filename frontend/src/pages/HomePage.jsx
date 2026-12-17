import { Container, VStack, Text, SimpleGrid} from '@chakra-ui/react'
import { Link } from 'react-router-dom'
import React from 'react'
import { useEffect } from 'react'
import { useProductStore } from '../store/product'
import ProductCard from '../components/ProductCard'

const HomePage = () => {

    const {fetchProducts, products} = useProductStore()

    useEffect(() => {
        fetchProducts(); 
    }, [fetchProducts])
    console.log(products); 
  return (
    <Container maxH='container.x1' py={12}>
        <VStack spacing={8} >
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

                Current Products

            </Text>

            <SimpleGrid
            
            column={{
                base: 1, 
                md: 2, 
                lg: 3
            }}
            spacing={10}
            w={"full"}

            
            >
            {products.map((product) => (
               <ProductCard key={product._id} product={product}/> 
            ))}
            </SimpleGrid>

            <Text fontSize='xl' textAlign={"center"} fontWeight='bold' color='gray.500'>
						No products found 😢{" "}
						<Link to={"/create"}>
							<Text as='span' color='blue.500' _hover={{ textDecoration: "underline" }}>
								Create a product
							</Text>

						</Link>
					</Text>
        </VStack>
    </Container>
  )
}

export default HomePage
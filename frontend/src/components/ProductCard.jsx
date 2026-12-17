import { useState } from 'react'
import {
    Box,
    Button,
    CloseButton,
    Dialog,
    Heading,
    HStack,
    IconButton,
    Image,
    Input,
    Portal,
    Text,
    VStack,
} from "@chakra-ui/react"
import { FaTrash } from "react-icons/fa"
import { CiEdit } from "react-icons/ci"
import { useProductStore } from '../store/product.js'

const ProductCard = ({ product }) => {
    const [isOpen, setIsOpen] = useState(false)
    const [updatedProduct, setUpdatedProduct] = useState({
        name: product.name,
        price: product.price,
        image: product.image,
    })
    const { deleteProduct, updateProduct } = useProductStore()

    const openEditDialog = () => {
        setUpdatedProduct({
            name: product.name,
            price: product.price,
            image: product.image,
        })
        setIsOpen(true)
    }

    const handleDeleteProduct = async () => {
        await deleteProduct(product._id)
    }

    const handleUpdateProduct = async () => {
        const result = await updateProduct(product._id, {
            ...updatedProduct,
            price: Number(updatedProduct.price),
        })

        if (result.success) {
            setIsOpen(false)
        }
    }

    const handleChange = (event) => {
        const { name, value } = event.target
        setUpdatedProduct((current) => ({ ...current, [name]: value }))
    }

    return (
        <Box
            shadow='lg'
            rounded='lg'
            overflow='hidden'
            transition='all 0.3s'
            _hover={{ transform: "translateY(-5px)", shadow: "xl" }}
        >
            <Image src={product.image} alt={product.name} h={48} w='full' objectFit='cover' />

            <Box p={4}>
                <Heading as='h3' size='md' mb={2}>{product.name}</Heading>
                <Text fontWeight='bold' mb={4}>${product.price}</Text>

                <HStack gap={3}>
                    <IconButton aria-label="Delete product" onClick={handleDeleteProduct} colorPalette="red">
                        <FaTrash />
                    </IconButton>
                    <IconButton aria-label="Edit product" onClick={openEditDialog} colorPalette="blue">
                        <CiEdit />
                    </IconButton>
                </HStack>
            </Box>

            <Dialog.Root open={isOpen} onOpenChange={(event) => setIsOpen(event.open)}>
                <Portal>
                    <Dialog.Backdrop />
                    <Dialog.Positioner>
                        <Dialog.Content>
                            <Dialog.Header>
                                <Dialog.Title>Update Product</Dialog.Title>
                            </Dialog.Header>
                            <Dialog.CloseTrigger asChild>
                                <CloseButton size="sm" />
                            </Dialog.CloseTrigger>
                            <Dialog.Body>
                                <VStack gap={4}>
                                    <Input
                                        placeholder="Product Name"
                                        name="name"
                                        value={updatedProduct.name}
                                        onChange={handleChange}
                                    />
                                    <Input
                                        placeholder="Price"
                                        name="price"
                                        type="number"
                                        value={updatedProduct.price}
                                        onChange={handleChange}
                                    />
                                    <Input
                                        placeholder="Image URL"
                                        name="image"
                                        value={updatedProduct.image}
                                        onChange={handleChange}
                                    />
                                </VStack>
                            </Dialog.Body>
                            <Dialog.Footer>
                                <Button variant="outline" onClick={() => setIsOpen(false)}>Cancel</Button>
                                <Button colorPalette="blue" onClick={handleUpdateProduct}>Save</Button>
                            </Dialog.Footer>
                        </Dialog.Content>
                    </Dialog.Positioner>
                </Portal>
            </Dialog.Root>
        </Box>
    )
}

export default ProductCard

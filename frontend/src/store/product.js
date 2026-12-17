import {create} from "zustand"

// products is the initial state that starts as a empty array 
// setProducts is the call back that will effect the inital state product
// exporting it so u can use throughout the entire file
export const useProductStore = create((set) => ({
    products: [], 
    setProducts: (products) => set({products}), 
    createProduct: async(newProduct)  => {
        if(!newProduct.name || !newProduct.image || !newProduct.price){
            return {success: false, message: 'Please fill in all feilds'}
        }
        const res = await fetch('/api/products', {
            method: "POST", 
            headers: {
                "Content-Type":"application/json"
            }, 
            body: JSON.stringify(newProduct)
        })
        const data = await res.json()
        if (!res.ok) {
            return { success: false, message: data.message }
        }
        set((state) => ({products:[...state.products, data.data]}))
        return { success: true, message: 'Product has been created', product: data.data }
    }, 
    fetchProducts: async () => {
        const res = await fetch("/api/products")
        const data = await res.json()
        set({products: data.data})
    },
    deleteProduct: async (pid) => {
        const res = await fetch(`/api/products/${pid}`, {
            method: "DELETE",
        })
        const data = await res.json()

        if (!res.ok) {
            return { success: false, message: data.message }
        }

        set((state) => ({
            products: state.products.filter((product) => product._id !== pid),
        }))

        return { success: true, message: data.message }
    },
    updateProduct: async (pid, updatedProduct) => {
        const res = await fetch(`/api/products/${pid}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(updatedProduct),
        })
        const data = await res.json()

        if (!res.ok) {
            return { success: false, message: data.message }
        }

        set((state) => ({
            products: state.products.map((product) =>
                product._id === pid ? data.data : product
            ),
        }))

        return { success: true, message: data.message, product: data.data }
    }
}))

// this is similar to saying 
// similar like using a use state hook 
// const [product, setProduct] = useState([])

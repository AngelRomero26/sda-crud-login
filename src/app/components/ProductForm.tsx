"use client" 
import {useState, useRef, useEffect} from "react"
import axios from 'axios'
import { useRouter, useParams } from "next/navigation"
function ProductForm(){
    const [ product, setProduct] = useState({
        name:"",
        price:0,
        description:"",
    })
    const [file, setFile] = useState(null);
    const form = useRef(null);
    const router = useRouter();
    const params = useParams();

    const handleChange = (e) => {
        setProduct({
            ...product,
            [e.target.name]: e.target.value
        })
        console.log(e.target.name, e.target.value)
    }

    useEffect(() =>{
        if (params.id){
            axios.get('/api/products/' + params.id).then(res => {
                setProduct({
                    name: res.data.name,
                    price: res.data.price,
                    description: res.data.description
                })
            })
        }
    }, [])
    const formData = new FormData();
    formData.append('name', product.name)
    formData.append('price', product.price)
    formData.append('description', product.description)
    
    if(file){
        formData.append("image", file)
    } 

    const handleSubmit = async (e) => {
        e.preventDefault()

        if(!params.id){                                                                                                                         
            const res = await axios.post('/api/products', formData, {headers:{'Content-Type': 'multipart/form-data'} })
            console.log(res)
        }else{
            const res = await axios.put('/api/products/' + params.id, formData, {headers:{'Content-Type': 'multipart/form-data'} })
            console.log(res)
            console.log('actualizando') 
        }
        
        form.current.reset();
        router.refresh()
        router.push('/')
    }

    return(
        <div className="flex">
            <form action="" className="bg-white shadow-md rounded-md px-8 pt-6 pb-8 mb-4" onSubmit={handleSubmit} ref={form}>

                <label htmlFor="name" className="block text-gray-700 text-sm font-bold mb-2">Product Name:</label>
                <input className="shadow appearance-none border rounded w-full py-2 px-3" name="name" type="text" placeholder='name' onChange={handleChange} value={product.name} autoFocus/>

                <label htmlFor="price" className="block text-gray-700 text-sm font-bold mb-2">Product Price:</label>
                <input className="shadow appearance-none border rounded w-full py-2 px-3" name="price" type="text" placeholder='00.00' onChange={handleChange} value={product.price}/>

                <label htmlFor="name" className="block text-gray-700 text-sm font-bold mb-2">Product Descrption:</label>
                <textarea className="shadow appearance-none border rounded w-full py-2 px-3" name="description" rows={3} placeholder='description' onChange={handleChange} value={product.description}/>

                <label htmlFor="ProductImage" className="block text-gray-700 text-sm font-bold mb-2">Product Image:</label>
                <input type="file" className="shadow appearance-none border rounded w-full py-2 px-3 mb-2" onChange={ (e) => {
                    setFile(e.target.files[0])
                }}/>
                {file && <img className="w-96 object-container mx-auto my-4" src={URL.createObjectURL(file)} alt="" />}

                <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">{params.id ? "Actualizar producto" : "Crear Producto"}</button>
            </form>

            
        </div>
    )
}    

export default ProductForm
import React from 'react'
import axios from 'axios'
import Buttons from './Buttons'
import CommentSection from '@/app/components/CommentSection'

async function loadProduct(productId){
    try{
        const {data} = await axios.get(`http://localhost:3000/api/products/${productId}`)
        return data;
    }catch(error){
        return null;
    }
}

export default async function ProductPage({params}) {
    const {id} = await params;
    const product = await loadProduct(id)

    if (!product) {
        return <div className="text-center mt-10 text-xl">Producto no encontrado</div>
    }

    return (
        <div className="container mx-auto py-8">
            <section className='flex justify-center items-start gap-6 mb-8'>
                <div className='p-6 bg-white shadow-md rounded-md w-1/2'>
                    <h3 className='text-3xl font-bold mb-3'>{product.name}</h3>
                    <h4 className='text-2xl font-bold text-blue-500 mb-4'>${product.price}</h4>
                    <p className='text-slate-700 mb-6'>{product.description}</p>
                    <Buttons productId={product.id}/>
                </div>
                <img src={product.image} className="w-1/2 object-cover rounded-md shadow-md" alt={product.name} />
            </section>

            <section className='w-full'>
                <CommentSection productId={id} />
            </section>
        </div>
    )
}
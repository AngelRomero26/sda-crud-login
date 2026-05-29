"use client"
import axios from 'axios'
import { useRouter } from 'next/navigation'

function Buttons({productId}) {
    const router = useRouter()

    return (
        <div className='flex gap-x-2 justify-end mt-2'>
            <button className='bg-red-500 hover:bg-red-700 text-white py-2 px-3 rounded'
            onClick={async ()=> {
                if(confirm('estas seguro que deseas eliminar este producto?')){
                    const res = await axios.delete('/api/products/' + productId)
                    console.log(res)
                    if(res.status === 200){
                        router.push('/')
                        router.refresh()
                    }
                }
            }}
            >Delete</button>
            <button className='bg-gray-500 hover:bg-gray-700 text-white py-2 px-3 rounded'
            onClick={() => {
                router.push(`/products/edit/${productId}`)
            }}
            >Edit</button>
        </div>  
    )
}

export default Buttons
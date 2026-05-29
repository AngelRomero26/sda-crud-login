import { NextResponse } from "next/server";
import { con } from "@/libs/mysql"
import { unlink } from "fs/promises";
import { processImage } from '@/libs/processImage'
import cloudinary from '@/libs/cloudinary'


export async function GET(){
   try{
     const results = await con.query('SELECT * FROM product')
    return NextResponse.json(results)
   }catch(error){
    return NextResponse.json({
        message: error instanceof Error ? error.message : 'Error desconocido',
    },
    {
        status:500,
    }
    )
   }
}

export async function POST(request: Request){

    try{
        const data = await request.formData()

        if(!data.get("name")){
            return NextResponse.json({
                message:'El nombre es requerido'
            },
            {
                status:400
            })
        }
        
        const image = data.get("image")
        if(!image){
            return NextResponse.json({
                message:'La imagen es requerida'
            },
            {
                status:400
            })
        }
    
        const filePath = await processImage(image)
        const res = await cloudinary.uploader.upload(filePath)
        console.log(res)

        if(res){
            await unlink(filePath)
        }

        const result = await con.query('INSERT INTO product SET ?', {
            name: data.get("name"),
            description: data.get("description"),
            price: data.get("price"),
            image: res.secure_url,
        })
        console.log(result)

    return NextResponse.json({
        name: data.get("name"), 
        description: data.get("description"),
        price: data.get("price"),
        id:result.insertId
    })
    }catch(error){
        console.log(error)
        return NextResponse.json({
            message: error instanceof Error ? error.message : 'Error desconocido',
        },
        {
        status:500
        })
    }
}
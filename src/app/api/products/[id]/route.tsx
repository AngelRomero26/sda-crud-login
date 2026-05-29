import { NextResponse } from "next/server";
import { con } from '@/libs/mysql';
import cloudinary from '@/libs/cloudinary'
import { unlink } from 'fs/promises'
import { processImage } from '@/libs/processImage'


interface Product{
    id:number;
    [key: string]: any;
}

export async function GET(_request:Request, {params}:{params:Promise<{id:string}>}){

    try{
        const {id} = await params;
        const result = await con.query('SELECT * FROM product WHERE id = ?', [id]) as any;
        const rows = Array.isArray(result) ? result : result[0] || [];

        if (rows.length === 0){
        return NextResponse.json({
            message:'Producto no encontrado',
        },
        {
            status:404,
        })
        }
        console.log(rows)
        return NextResponse.json(rows[0]);

    }catch(error){
        return NextResponse.json({
            message:error instanceof Error ? error.message: 'Error desconocido',
        },
        { status:500 }
        );
    }
}

export async function DELETE(_request:Request, {params}:{params:Promise<{id:string}>}){
    try{
    const {id} = await params;
    const result = await con.query('DELETE FROM product WHERE id = ?', [id]) as any;

    if(result.affectedRows === 0){
        return NextResponse.json({
            message:'Producto no encontrado',
        },
        {
            status:404,
        })
    }
    return NextResponse.json({
        message:'Producto eliminado correctamente',
    },
    {
        status:200,
    })
    }catch(error){
        return NextResponse.json({
            message: error instanceof Error ? error.message: 'Error desconocido'
        },
        { status:500 });
    } 
}

export async function PUT(_request:Request, {params}:{params:Promise<{id:string}>}){

   try{
        const data = await _request.formData()
        const image = data.get('image')
        const updatedData = { 
            name:data.get("name"),
            price:data.get("price"),
            description:data.get("description"), 
        }

        if(!data.get("name")){
            return NextResponse.json({
                message: "Nombre es requerido"
            },
            {
                status:400,
            })
        }
        if(image){
            const filePath = await processImage(image)
            
            const res = await cloudinary.uploader.upload(filePath)
            updatedData.image = res.secure_url
            console.log(res)

            if(res){
                await unlink(filePath)
            }
        }

        const {id} = await params;
        const result = await con.query('UPDATE product SET ? WHERE id = ?', [
            updatedData,
            id]) as any;
        console.log(result)

        if(result.affectedRows === 0){
            return NextResponse.json({
                message: 'Producto no encontrado',
            },
            {
                status:404,
            });
        }

        const updateProduct = await con.query('SELECT * FROM product WHERE id = ?', [id]) as any;
    
        return NextResponse.json(updateProduct[0]);
   }catch(error){
        return NextResponse.json({
            message: error instanceof Error ? error.message: 'Error desconocido'
        },
        { status:500 });
   }
}
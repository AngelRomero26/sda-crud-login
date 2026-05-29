import { NextResponse } from "next/server";
import { con } from "@/libs/mysql";

export async function POST(request: Request) {
    try {
        const { user_id, product_id, comment } = await request.json();

        if (!user_id || !product_id || !comment) {
            return NextResponse.json({
                message: "Todos los campos son requeridos"
            }, { status: 400 });
        }

        if (comment.trim().length === 0) {
            return NextResponse.json({
                message: "El comentario no puede estar vacío"
            }, { status: 400 });
        }

        const result = await con.query(
            'INSERT INTO comments (user_id, product_id, comment) VALUES (?, ?, ?)',
            [user_id, product_id, comment]
        ) as any;

        return NextResponse.json({
            message: "Comentario creado",
            id: result.insertId
        }, { status: 201 });

    } catch (error) {
        console.error(error)
        return NextResponse.json({
            message: error instanceof Error ? error.message : "Error en el servidor"
        }, { status: 500 });
    }
}
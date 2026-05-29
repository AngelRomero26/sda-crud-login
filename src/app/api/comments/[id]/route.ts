import { NextResponse } from "next/server";
import { con } from "@/libs/mysql";

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
    try {
        const { id } = await params;

        const comments = await con.query(
            'SELECT c.id, c.user_id, c.product_id, c.comment, c.created_at, u.name as user_name FROM comments c JOIN users u ON c.user_id = u.id WHERE c.product_id = ? ORDER BY c.created_at DESC',
            [id]
        ) as any[];

        return NextResponse.json(comments || []);

    } catch (error) {
        console.error(error)
        return NextResponse.json({
            message: error instanceof Error ? error.message : "Error en el servidor"
        }, { status: 500 });
    }
}
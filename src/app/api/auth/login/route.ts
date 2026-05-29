import { NextResponse } from "next/server";
import { con } from "@/libs/mysql";
import bcrypt from "bcryptjs";

export async function POST(request: Request) {
    try {
        const { email, password } = await request.json();

        if (!email || !password) {
            return NextResponse.json({
                message: "Email y contraseña son requeridos"
            }, { status: 400 });
        }

        // Buscar usuario por email
        const users = await con.query('SELECT * FROM users WHERE email = ?', [email]) as any[];
        
        if (!users || users.length === 0) {
            return NextResponse.json({
                message: "Usuario no encontrado"
            }, { status: 401 });
        }

        const user = users[0];

        // Comparar contraseñas
        const passwordMatch = await bcrypt.compare(password, user.password);

        if (!passwordMatch) {
            return NextResponse.json({
                message: "Contraseña incorrecta"
            }, { status: 401 });
        }

        // Usuario autenticado
        return NextResponse.json({
            message: "Sesión iniciada correctamente",
            user: {
                id: user.id,
                name: user.name,
                email: user.email
            }
        }, { status: 200 });

    } catch (error) {
        return NextResponse.json({
            message: error instanceof Error ? error.message : "Error en el servidor"
        }, { status: 500 });
    }
}
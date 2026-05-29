import { NextResponse } from "next/server";
import { con } from "@/libs/mysql";
import bcrypt from "bcryptjs";

export async function POST(request: Request) {
    try {
        const { name, email, password } = await request.json();

        if (!name || !email || !password) {
            return NextResponse.json({
                message: "Todos los campos son requeridos"
            }, { status: 400 });
        }

        // Verificar si el email ya existe
        const userExists = await con.query('SELECT * FROM users WHERE email = ?', [email]) as any[];
        
        if (userExists && userExists.length > 0) {
            return NextResponse.json({
                message: "El email ya está registrado"
            }, { status: 400 });
        }

        // Encriptar la contraseña
        const hashedPassword = await bcrypt.hash(password, 10);

        // Insertar usuario en la base de datos
        const result = await con.query('INSERT INTO users (name, email, password) VALUES (?, ?, ?)', 
            [name, email, hashedPassword]) as any;

        return NextResponse.json({
            message: "Usuario registrado correctamente",
            id: result.insertId
        }, { status: 201 });

    } catch (error) {
        return NextResponse.json({
            message: error instanceof Error ? error.message : "Error en el servidor"
        }, { status: 500 });
    }
}
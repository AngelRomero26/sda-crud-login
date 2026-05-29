import { NextResponse } from "next/server";
import {con} from '@/libs/mysql'

export async function GET(){
    const result = await con.query('SELECT NOW()')
    // console.log(result)
    return NextResponse.json({ message: result[0]["NOW()"]});
}

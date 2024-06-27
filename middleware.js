import { getToken } from "next-auth/jwt"
import { NextRequest, NextResponse } from "next/server"

export async function middleware(req) {
  // console.log("Middleware headers ==============> ", req.headers)
  const token = await getToken({ req })
  NextResponse.next()
}
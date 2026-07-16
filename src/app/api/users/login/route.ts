"use client"

import { connect } from "@/src/dbconfig/dbconfig";
import User from "@/src/models/UserModel";
import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { error } from "console";
import { create } from "domain";
import { jsx } from "react/jsx-runtime";


connect()

export async function POST(request: NextRequest) {
  try {

    const reqBody = request.json()
    const { email, password } = await reqBody;
    console.log(reqBody)

    const user = await User.findOne({ email })

    if (!user) {
      return NextResponse.json({
        error: "user not found"
      }, { status: 400 })

    }

    const validPass = await bcrypt.compare(password, user.password)

    {/* check if the password is valid or not  */}
    if (!validPass) {
      NextResponse.json({ error: "The password is not valid" }, { status: 400 })
    }


    const tokenData = {
      id:user._id,
      username: user.name,
      email: user.email
    }

    // create token

    // const token = await jwt.sign(tokenData, process.env.JWT_SECRET_KEY, {expiresIn:"1h"})



  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
import { connect } from "@/src/dbconfig/dbconfig";

import User from "@/src/models/UserModel";

import { NextRequest, NextResponse } from "next/server";

import bcrypt from "bcryptjs";
import { log } from "console";

connect();

export async function POST(request: NextRequest) {
  try {
    const rqBody = await request.json();
    const { username, email, password } = rqBody;

    console.log(rqBody);

    //check if user already exist

    const user = await User.findOne({ email });

    if (user) {
      return NextResponse.json(
        {
          error: "user already exist",
        },
        { status: 400 },
      );
    }

    //hashing the password

    const salt = await bcrypt.genSalt(10);
    const hashedPass = await bcrypt.hash(password, salt);

    const newUser = new User({
      username,
      email,
      password: hashedPass,
    });

    const savedUser = await newUser.save();

    console.log(savedUser);

    return NextResponse.json({
      message: "user created successfully",
      success: true,
      savedUser,
    });
  }
  
  catch (error: any) {
    return NextResponse.json(
      {
        error: error.message,
      },
      { status: 500 },
    );
  }
}

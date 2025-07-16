import { SenderType } from "@/types/sender_type";
import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(request: NextRequest, response: NextResponse) {
  const sender: SenderType = await request.json();

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.NODEMAILER_EMAIL,
      pass: process.env.NODEMAILER_PASSWORD,
    },
  });

  const subject: string = `Enquiry by ${sender.name}`;

  const mailOptions = {
    from: {
      name: sender.name,
      address: sender.email,
    },
    to: process.env.CLIENT_EMAIL,
    replyTo: sender.email,
    subject,
    html: `
      <p>Name: ${sender.name}</p>
      <p>Email: ${sender.email}</p>
      <p>Phone number: ${sender.phone}</p>
      <p>Message: ${sender.message}</p>
    `,
  };

  const promise: any = await new Promise((resolve, reject) => {
    transporter.sendMail(mailOptions, (err, response) => {
      if (err) {
        reject(err);
      } else {
        resolve(response);
      }
    });
  });

  if (promise.accepted) {
    return NextResponse.json({ message: "Email send successfully." });
  } else {
    return NextResponse.json({ message: "Email not sent." });
  }
}

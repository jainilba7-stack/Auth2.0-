import nodemailer from "nodemailer";


const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: {
        user: "jsshah136@gmail.com",
        pass: "brjaqxjduojgnmfi"
    }
})
const sendOtpEmail = async (email, otp) => {
    await transporter.sendMail({
        from: "jsshah136@gmail.com",
        to: email,
        subject: "verify your email",
        html: `<div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;">
        <h2>Email Verification</h2>
        <p>your one time password(otp)is:</p>
        <h1 style="letter-spacing: 5px;">${otp}</h1>
        <p>this otp is valid for <strong>10 minutes </strong>.</p>
        <p>if you did'nt request this then ignore it.</p>
        </div>
        `,
    })
}

export { sendOtpEmail }

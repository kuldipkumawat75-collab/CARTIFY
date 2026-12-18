const nodeMaier= require('nodemailer');

const sendEmail= async (email,subject,text)=>{
    try{
        const transporter= nodeMaier.createTransport({
           service: "gmail",
           auth:{
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS
           }
        });
        const mailOptions={
            from: process.env.EMAIL_USER,
            to: email,
            subject:subject,
            text: text
        };
        await transporter.sendMail(mailOptions);
        console.log(`Email successfully sent to ${email}`);
    }

    catch (error){
    console.error(`Failed to send email to ${email}: ${error.text}`);  
  }
};

module.exports=sendEmail;
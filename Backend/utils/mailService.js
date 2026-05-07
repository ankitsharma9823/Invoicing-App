const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.MAIL_USER,
    pass: process.env.MAIL_PASS?.replace(/\s/g, ""), 
  },
});

transporter.verify((error, success) => {
  if (error) {
    console.error("Email configuration error:", error.message);
  } else {
    console.log("Email service ready");
  }
});

const sendOtpEmail = async (email, otp) => {
  try {
    if (!process.env.MAIL_USER || !process.env.MAIL_PASS) {
      throw new Error("Email credentials not configured in .env");
    }

    const mailOptions = {
      from: process.env.MAIL_USER,
      to: email,
      subject: "Password Reset OTP - Invoice Generator",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #333;">Password Reset Request</h2>
          <p style="color: #666;">You requested to reset your password. Use the OTP below to proceed:</p>
          <div style="background-color: #f0f0f0; padding: 20px; border-radius: 8px; text-align: center; margin: 20px 0;">
            <h3 style="color: #000; letter-spacing: 4px; font-size: 24px; margin: 0;">${otp}</h3>
          </div>
          <p style="color: #666;">This OTP will expire in 10 minutes.</p>
          <p style="color: #999; font-size: 12px;">If you didn't request this, please ignore this email.</p>
        </div>
      `,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log("Email sent:", info.messageId);
    return { success: true, message: "OTP sent successfully" };
  } catch (error) {
    console.error("Email sending error:", error.message);
    return { 
      success: false, 
      message: "Failed to send OTP: " + error.message, 
      error 
    };
  }
};

const sendInvoiceEmail = async (email, invoice) => {
  try {
    const {
      invoiceNumber,
      customerName,
      businessName,
      total, // Subtotal
      vatTotal,
      taxTotal,
      grandTotal,
      items,
      dueDate,
      status,
      balanceDue
    } = invoice;

    const mailOptions = {
      from: `"${businessName}" <${process.env.MAIL_USER}>`,
      to: email,
      subject: `Invoice ${invoiceNumber} from ${businessName}`,
      html: `
        <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 600px; margin: 0 auto; color: #1e293b; border: 1px solid #e2e8f0; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);">
          <div style="background-color: #0f172a; padding: 32px; text-align: center; color: white;">
            <h1 style="margin: 0; font-size: 20px; font-weight: 800; letter-spacing: 2px;">INVOICE</h1>
            <p style="opacity: 0.7; margin-top: 8px; font-size: 14px;">${invoiceNumber}</p>
          </div>
          
          <div style="padding: 32px; background-color: #ffffff;">
            <h2 style="font-size: 18px; font-weight: 700; margin-bottom: 8px;">Hello ${customerName},</h2>
            <p style="color: #64748b; line-height: 1.6;">${businessName} has sent you a new invoice. Here is a summary of your balance.</p>
            
            <div style="margin: 24px 0; padding: 20px; background-color: #f8fafc; border-radius: 12px; border: 1px solid #f1f5f9;">
              <table style="width: 100%; border-collapse: collapse;">
                <tr>
                  <td style="color: #64748b; font-size: 11px; font-weight: 800; text-transform: uppercase; padding-bottom: 4px;">Balance Due</td>
                  <td style="color: #64748b; font-size: 11px; font-weight: 800; text-transform: uppercase; padding-bottom: 4px; text-align: right;">Status</td>
                </tr>
                <tr>
                  <td style="font-size: 24px; font-weight: 900; color: #0f172a;">रु ${balanceDue.toLocaleString()}</td>
                  <td style="text-align: right;">
                    <span style="background-color: ${status === 'paid' ? '#ecfdf5' : '#fffbeb'}; color: ${status === 'paid' ? '#065f46' : '#92400e'}; padding: 4px 12px; border-radius: 9999px; font-size: 11px; font-weight: 700; text-transform: uppercase; border: 1px solid ${status === 'paid' ? '#d1fae5' : '#fef3c7'};">
                      ${status.replace('-', ' ')}
                    </span>
                  </td>
                </tr>
              </table>
            </div>

            <h3 style="font-size: 12px; font-weight: 800; text-transform: uppercase; margin-bottom: 12px; color: #94a3b8; border-bottom: 1px solid #f1f5f9; padding-bottom: 8px;">Items Summary</h3>
            <table style="width: 100%; margin-bottom: 24px; border-collapse: collapse;">
              ${items.map(item => `
                <tr style="border-bottom: 1px solid #f8fafc;">
                  <td style="padding: 12px 0;">
                    <div style="font-size: 14px; font-weight: 700; color: #1e293b;">${item.name}</div>
                    <div style="font-size: 12px; color: #64748b;">${item.quantity} × रु ${item.price.toLocaleString()}</div>
                  </td>
                  <td style="padding: 12px 0; font-size: 14px; font-weight: 700; text-align: right; color: #1e293b;">
                    रु ${(item.quantity * item.price).toLocaleString()}
                  </td>
                </tr>
              `).join('')}
            </table>

            <div style="margin-left: auto; width: 200px; border-top: 2px solid #f1f5f9; padding-top: 12px;">
              <table style="width: 100%; font-size: 13px; color: #64748b;">
                <tr>
                  <td style="padding: 4px 0;">Subtotal:</td>
                  <td style="padding: 4px 0; text-align: right;">रु ${total.toLocaleString()}</td>
                </tr>
                <tr>
                  <td style="padding: 4px 0;">VAT:</td>
                  <td style="padding: 4px 0; text-align: right;">रु ${vatTotal.toLocaleString()}</td>
                </tr>
                <tr>
                  <td style="padding: 4px 0;">Tax:</td>
                  <td style="padding: 4px 0; text-align: right;">रु ${taxTotal.toLocaleString()}</td>
                </tr>
                <tr style="font-size: 16px; font-weight: 800; color: #0f172a;">
                  <td style="padding: 12px 0 4px 0;">Grand Total:</td>
                  <td style="padding: 12px 0 4px 0; text-align: right;">रु ${grandTotal.toLocaleString()}</td>
                </tr>
              </table>
            </div>

            ${dueDate ? `
            <div style="margin-top: 24px; padding: 12px; background-color: #fff7ed; border-radius: 8px; border: 1px solid #ffedd5;">
                <p style="font-size: 12px; color: #9a3412; margin: 0;"><b>Payment Due Date:</b> ${new Date(dueDate).toLocaleDateString()}</p>
            </div>` : ''}
            
            <div style="margin-top: 32px; border-top: 1px solid #f1f5f9; padding-top: 24px; text-align: center;">
              <p style="font-size: 12px; color: #94a3b8; margin: 0;">If you have any questions, contact us at <b>${process.env.MAIL_USER}</b></p>
            </div>
          </div>
        </div>
      `,
    };

    const info = await transporter.sendMail(mailOptions);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error("Invoice email error:", error.message);
    return { success: false, error: error.message };
  }
};

module.exports = { sendOtpEmail, sendInvoiceEmail };
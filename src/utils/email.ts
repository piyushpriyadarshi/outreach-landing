import axios from 'axios';

interface EmailData {
    senderName: string;
    senderEmail: string;
    recipientEmail: string;
    recipientName: string;
    subject: string;
    htmlContent: string;
}

interface ApiResponse {
    success: boolean;
    messageId?: string;
    message?: string;
    error?: any;
}

async function sendBrevoEmail(emailData: EmailData, apiKey: string): Promise<ApiResponse> {
    const {
        senderName,
        senderEmail,
        recipientEmail,
        recipientName,
        subject,
        htmlContent
    } = emailData;

    try {
        const response = await axios.post('https://api.brevo.com/v3/smtp/email', {
            sender: {
                name: senderName,
                email: senderEmail
            },
            to: [
                {
                    email: recipientEmail,
                    name: recipientName
                }
            ],
            subject: subject,
            htmlContent: htmlContent
        }, {
            headers: {
                'accept': 'application/json',
                'api-key': apiKey,
                'content-type': 'application/json'
            }
        });

        return {
            success: true,
            messageId: response.data.messageId,
            message: 'Email sent successfully'
        };
    } catch (error: any) {
        console.error('Error sending email:', error.response?.data || error.message);
        return {
            success: false,
            error: error.response?.data || error.message
        };
    }
}

export interface FormData {
    name: string;
    email: string;
    phone: string;
    company?: string;
    type: string;
    source: string;
    metadata: {
        teamSize?: string;
        message?: string;
        subject?: string;
    };
}

export interface EmailConfig {
    apiKey: string;
    senderName: string;
    senderEmail: string;
    recipientEmail: string;
    recipientName: string;
}

/**
 * Function to handle contact and demo request emails
 * @param {FormData} formData - Form data in the specified format
 * @param {EmailConfig} config - Email configuration
 * @param {string} formType - Type of form ('demo' or 'contact')
 * @returns {Promise<ApiResponse>} - API response
 */
export async function sendContactEmail(
    formData: FormData,
    config: EmailConfig,
    formType: 'demo' | 'contact'
): Promise<ApiResponse> {
    const {
        name,
        email,
        phone,
        company,
        type,
        source,
        metadata
    } = formData;

    const subject = formType === 'demo'
        ? `New Demo Request from ${name} - ${company}`
        : (metadata.subject || `New Contact Us Query from ${name}`);

    // Create HTML content for the email
    const htmlContent = `
        <!DOCTYPE html>
        <html>
        <head>
            <style>
                body { font-family: Arial, sans-serif; line-height: 1.6; }
                .container { max-width: 600px; margin: 0 auto; padding: 20px; }
                .header { background-color: #f4f4f4; padding: 10px; text-align: center; }
                .content { margin: 20px 0; }
                .field { margin-bottom: 10px; }
                .field-label { font-weight: bold; color: #333; }
                .footer { margin-top: 30px; padding-top: 10px; border-top: 1px solid #ddd; color: #666; }
            </style>
        </head>
        <body>
            <div class="container">
                <div class="header">
                    <h2>${subject}</h2>
                </div>
                <div class="content">
                    <div class="field">
                        <span class="field-label">Name:</span> ${name}
                    </div>
                    <div class="field">
                        <span class="field-label">Email:</span> ${email}
                    </div>
                    <div class="field">
                        <span class="field-label">Phone:</span> ${phone}
                    </div>
                    ${company ? `
                    <div class="field">
                        <span class="field-label">Company:</span> ${company}
                    </div>
                    ` : ''}
                    <div class="field">
                        <span class="field-label">Request Type:</span> ${type}
                    </div>
                    <div class="field">
                        <span class="field-label">Source:</span> ${source}
                    </div>
                    ${metadata.teamSize ? `
                    <div class="field">
                        <span class="field-label">Team Size:</span> ${metadata.teamSize}
                    </div>
                    ` : ''}
                     ${metadata.subject ? `
                    <div class="field">
                        <span class="field-label">Subject:</span> ${metadata.subject}
                    </div>
                    ` : ''}
                    ${metadata.message ? `
                    <div class="field">
                        <span class="field-label">Message:</span> ${metadata.message}
                    </div>
                    ` : ''}
                </div>
                <div class="footer">
                    <p>This email was generated from the landing page form submission.</p>
                    <p>Timestamp: ${new Date().toLocaleString()}</p>
                </div>
            </div>
        </body>
        </html>
    `;

    const emailData: EmailData = {
        senderName: config.senderName,
        senderEmail: config.senderEmail,
        recipientEmail: config.recipientEmail,
        recipientName: config.recipientName,
        subject: subject,
        htmlContent: htmlContent
    };

    return await sendBrevoEmail(emailData, config.apiKey);
}

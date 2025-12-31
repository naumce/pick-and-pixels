import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

interface SendEmailParams {
    to: string | string[];
    subject: string;
    react: React.ReactElement;
    from?: string;
}

export async function sendEmail({
    to,
    subject,
    react,
    from = 'Peaks & Pixels <noreply@peaksandpixels.com>',
}: SendEmailParams) {
    try {
        const data = await resend.emails.send({
            from,
            to,
            subject,
            react,
        });

        console.log('Email sent successfully:', data);
        return { success: true, data };
    } catch (error) {
        console.error('Error sending email:', error);
        return { success: false, error };
    }
}

// Specific email sending functions
export async function sendBookingConfirmation(
    to: string,
    bookingData: {
        customerName: string;
        tourName: string;
        tourDate: string;
        tourTime: string;
        participants: number;
        totalAmount: number;
        bookingReference: string;
        meetingPoint: string;
    }
) {
    const { BookingConfirmationEmail } = await import(
        '../emails/templates/booking-confirmation'
    );

    return sendEmail({
        to,
        subject: `Booking Confirmed: ${bookingData.tourName} - ${bookingData.tourDate}`,
        react: BookingConfirmationEmail(bookingData),
    });
}

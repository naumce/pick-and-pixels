import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
    // Clear existing data
    await prisma.booking.deleteMany();
    await prisma.tourInstance.deleteMany();
    await prisma.tour.deleteMany();

    // Seed Tours
    const tours = await Promise.all([
        prisma.tour.create({
            data: {
                name: 'Golden Hour Summit',
                slug: 'golden-hour-summit',
                description: 'Capture the breathtaking beauty of mountain landscapes during the magical golden hour. This sunrise tour takes you to the best vantage points for stunning photography.',
                shortDescription: 'Sunrise photography tour with expert guidance',
                type: 'SUNRISE',
                difficulty: 'MODERATE',
                duration: 240, // 4 hours in minutes
                maxParticipants: 8,
                minParticipants: 2,
                basePrice: 8900, // in cents (€89)
                location: 'Galičica National Park, North Macedonia',
                meetingPoint: 'Struga Town Square, near Lake Ohrid',
                latitude: 41.1783,
                longitude: 20.6783,
                inclusions: ['Professional photography guide', 'Transportation to summit', 'Hot beverages', 'Photography tips and techniques'],
                exclusions: ['Personal camera equipment', 'Breakfast', 'Travel insurance'],
                whatToBring: ['Camera with manual settings', 'Tripod', 'Warm clothing', 'Comfortable hiking boots', 'Water bottle'],
                cancellationPolicy: 'Free cancellation up to 48 hours before the tour. 50% refund for cancellations within 24-48 hours.',
                isActive: true,
                featured: true,
            },
        }),
        prisma.tour.create({
            data: {
                name: 'Mountain Explorer',
                slug: 'mountain-explorer',
                description: 'A full-day adventure exploring the most photogenic mountain trails. Perfect for intermediate photographers looking to capture diverse landscapes.',
                shortDescription: 'Full-day mountain photography expedition',
                type: 'FULL_DAY',
                difficulty: 'CHALLENGING',
                duration: 480, // 8 hours
                maxParticipants: 6,
                minParticipants: 3,
                basePrice: 14900, // €149
                location: 'Jablanica Mountain, North Macedonia',
                meetingPoint: 'Ohrid Old Town, St. Sophia Church',
                latitude: 41.1171,
                longitude: 20.8019,
                inclusions: ['Expert mountain guide', 'Packed lunch', 'Transportation', 'Photography workshop'],
                exclusions: ['Camera equipment', 'Personal expenses', 'Insurance'],
                whatToBring: ['DSLR or mirrorless camera', 'Multiple lenses', 'Extra batteries', 'Hiking gear', 'Sunscreen'],
                cancellationPolicy: 'Free cancellation up to 72 hours before. No refund within 72 hours.',
                isActive: true,
                featured: true,
            },
        }),
        prisma.tour.create({
            data: {
                name: 'Alpine Expedition',
                slug: 'alpine-expedition',
                description: 'Two-day intensive photography expedition for experienced photographers. Includes overnight camping and sunrise/sunset sessions.',
                shortDescription: 'Multi-day alpine photography adventure',
                type: 'MULTI_DAY',
                difficulty: 'EXPERT',
                duration: 2880, // 48 hours
                maxParticipants: 4,
                minParticipants: 2,
                basePrice: 39900, // €399
                location: 'Galičica Peak, North Macedonia',
                meetingPoint: 'Struga Waterfront Promenade',
                latitude: 41.1783,
                longitude: 20.6783,
                inclusions: ['Professional guide', 'Camping equipment', 'All meals', 'Transportation', 'Advanced photography masterclass'],
                exclusions: ['Personal camera gear', 'Travel to meeting point', 'Personal items'],
                whatToBring: ['Professional camera equipment', 'Multiple lenses', 'Camping clothes', 'Personal medication', 'Headlamp'],
                cancellationPolicy: 'Free cancellation up to 7 days before. 50% refund 3-7 days before. No refund within 3 days.',
                isActive: true,
                featured: false,
            },
        }),
    ]);

    console.log('✅ Seeded tours:', tours.length);

    // Seed Tour Instances (scheduled dates)
    const today = new Date();
    const instances = [];

    for (const tour of tours) {
        // Create instances for the next 30 days
        for (let i = 1; i <= 30; i++) {
            const date = new Date(today);
            date.setDate(date.getDate() + i);

            // Skip some random dates to show variety
            if (i % 3 === 0) continue;

            const instance = await prisma.tourInstance.create({
                data: {
                    tourId: tour.id,
                    scheduledDate: date,
                    startTime: tour.type === 'SUNRISE' ? '05:30' : tour.type === 'FULL_DAY' ? '07:00' : '06:00',
                    endTime: tour.type === 'SUNRISE' ? '09:30' : tour.type === 'FULL_DAY' ? '15:00' : '18:00',
                    availableSpots: tour.maxParticipants,
                    status: 'SCHEDULED',
                    price: tour.basePrice,
                },
            });
            instances.push(instance);
        }
    }

    console.log('✅ Seeded tour instances:', instances.length);
}

main()
    .catch((e) => {
        console.error('❌ Seed error:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });

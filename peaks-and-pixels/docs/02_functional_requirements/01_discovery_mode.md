[MODE: DISCOVERY]

# REQUIREMENTS-FORGE Discovery Mode
## Peaks & Pixels - Functional Requirements Discovery

---

## Business Analysis Context Integration

### Application Overview
**Business Name**: Peaks & Pixels Photography Adventure Tours  
**Business Type**: Photography-focused mountain tourism service  
**Scale Classification**: Small Scale (S)  
**Business Model**: B2C service-based tourism with B2B partnership channels

### Core Business Objectives (from Business Analysis)
1. Create sustainable tourism business promoting Struga mountain tourism
2. Qualify for and effectively utilize municipal subsidy support (300,000 MKD proportional share)
3. Fill market gap for photography-focused mountain tourism in Ohrid-Prespa region
4. Extend tourism season through year-round operations capability
5. Generate organic regional marketing through client-generated content

### Strategic Positioning
- **Market Position**: Premium niche specialist - only photography-focused mountain tour provider in region
- **Differentiation**: Dual expertise (certified mountain guide + professional photographer)
- **Target Scale**: Small Scale operations (solo operator Year 1, potential 2-3 team by Year 3)
- **Revenue Target**: €32,000 Year 1 (moderate scenario), 65-80 tours, 325-400 participants

---

## Stakeholder and User Type Identification

### Primary User Types (from Business Analysis)

**1. Tour Participants (End Users)**

**Segment 1A: Amateur Photography Enthusiasts (25-45 years)** - 40% of target market
- Hobbyist photographers with personal camera equipment
- Seeking photography skill improvement through expert instruction
- Willing to pay premium for unique locations and guided access
- Need safe mountain access with professional guiding
- Want portfolio-quality photos to take home

**Segment 1B: Content Creators & Travel Bloggers (20-35 years)** - 30% of target market
- Instagram influencers, YouTube vloggers, TikTok creators
- Need spectacular visual content for platforms
- Value unique, "undiscovered" locations for fresh content
- Require insider knowledge and exclusive access
- Often seek collaboration and cross-promotion opportunities

**Segment 1C: International Adventure Tourists (30-55 years)** - 20% of target market
- Travelers combining physical activity with cultural experiences
- Photography as documentation of adventures
- Seek authentic, off-beaten-path experiences
- Value safety, professional organization, comprehensive service
- Moderate to high spending capacity

**Segment 1D: Corporate Team-Building Groups** - 10% of target market
- Companies seeking creative team activities
- Photography as team bonding experience
- Need appropriate difficulty for varied fitness levels
- Require professional coordination and logistics
- Value unique, memorable corporate experiences

**2. Business Owner/Operator (Primary Administrator)**
- Founder/guide responsible for all operations
- Mountain guide certification holder
- Professional photographer with teaching capability
- Business manager handling bookings, marketing, finances
- Safety officer responsible for risk management

**3. Partnership Users (Secondary Users)**

**3A: Hotel/Accommodation Partners**
- Front desk staff making referrals
- Concierge services recommending tours
- Need simple referral process and commission tracking

**3B: Tourism Agency Partners**
- Travel agents booking tours for clients
- Need wholesale pricing and package information
- Require reliable service delivery and communication

**3C: Restaurant Partners**
- Restaurants providing meals for full-day tours
- Need advance notice and group coordination
- Require payment and logistics coordination

**4. Regulatory/Oversight Users**

**4A: Municipality of Struga Tourism Department**
- Subsidy program administrators
- Need reporting on tourism promotion impact
- Require documentation of activities and participants

**4B: Mountain Rescue Service (PSS - pss.org.mk)**
- Emergency coordination and rescue services
- Need tour schedules and participant counts
- Require emergency contact and location information

**4C: Galičica National Park Authority**
- Park management and environmental oversight
- Need compliance with park regulations
- Require permits and activity reporting

### User Roles and Permissions Implied

**Tourist/Participant Roles**:
- Guest (browsing, inquiry)
- Registered User (booking, profile management)
- Booked Participant (tour access, pre-tour info, post-tour content)
- Repeat Customer (loyalty benefits, referral credits)

**Business Operator Roles**:
- Administrator (full system access)
- Guide (tour management, participant communication)
- Marketing Manager (content, social media, partnerships)
- Financial Manager (bookings, payments, reporting)

**Partner Roles**:
- Hotel Partner (referral submission, commission tracking)
- Agency Partner (wholesale booking, client management)
- Restaurant Partner (meal coordination, payment tracking)

**Oversight Roles**:
- Municipality Reporter (read-only access to impact metrics)
- PSS Coordinator (read-only access to tour schedules and emergency info)
- Park Authority (read-only access to activity reports)

---

## Explicit Functional Requirements Extracted

### Core Business Processes Identified

**1. Tour Discovery and Booking Process**
- Website presence with tour information and photography gallery
- Tour catalog with descriptions, pricing, difficulty levels, duration
- Availability calendar showing open dates and slots
- Online booking system with date/tour selection
- Payment processing (credit cards, PayPal, bank transfer)
- Booking confirmation and communication
- Pre-tour information delivery (what to bring, meeting point, safety briefing)

**2. Tour Operations Management**
- Tour scheduling and calendar management
- Participant roster and information collection
- Equipment preparation and checklist management
- Weather monitoring and tour status updates
- Safety briefing documentation and waivers
- Emergency contact and medical information collection
- Tour execution tracking and logging
- Post-tour photo delivery and sharing

**3. Customer Relationship Management**
- Customer database and profile management
- Booking history and preferences tracking
- Communication management (email, WhatsApp, SMS)
- Review and feedback collection
- Referral tracking and reward management
- Loyalty program and repeat customer benefits
- Email newsletter and marketing campaigns

**4. Partnership Management**
- Partner registration and agreement management
- Referral tracking and attribution
- Commission calculation and payment processing
- Partnership materials and resource sharing
- Performance tracking and reporting
- Communication and coordination tools

**5. Financial Management**
- Revenue tracking by tour type, season, booking source
- Expense tracking and categorization
- Commission payments to partners
- Subsidy fund allocation and tracking
- Cash flow management and projections
- Financial reporting (monthly, quarterly, annual)
- Tax documentation and compliance

**6. Marketing and Content Management**
- Website content management (tours, locations, blog)
- Social media content scheduling and posting
- Client photo gallery (with permissions)
- Review and testimonial management
- SEO optimization and analytics
- Email marketing campaigns
- Promotional offers and discount codes

**7. Safety and Compliance Management**
- Safety protocol documentation and checklists
- Equipment inspection and maintenance tracking
- Participant fitness and capability screening
- Weather monitoring and decision logging
- Incident reporting and documentation
- Insurance documentation and claims
- Regulatory compliance tracking (certifications, permits)
- PSS tour reporting and emergency coordination

**8. Reporting and Analytics**
- Tourism promotion impact metrics (participants, reach, partnerships)
- Municipality subsidy reporting
- Financial performance dashboards
- Customer satisfaction and NPS tracking
- Marketing channel effectiveness analysis
- Tour performance and capacity utilization
- Partnership performance tracking

### Implied Capabilities and Features

**Tour Management**:
- Multiple tour types with different pricing tiers
- Group size limits and capacity management
- Seasonal tour offerings and variations
- Custom/private tour request handling
- Multi-day expedition logistics
- Equipment rental management
- Cancellation and rescheduling policies

**Customer Experience**:
- Mobile-responsive website for on-the-go booking
- Photo gallery showcasing locations and client work
- Blog content with photography tips and location guides
- Testimonial and review display
- FAQ and help resources
- Multi-language support (Macedonian, English minimum)
- Accessibility considerations

**Communication**:
- Automated booking confirmations
- Pre-tour reminder emails
- Weather update notifications
- Post-tour thank you and review requests
- Newsletter subscriptions
- WhatsApp Business integration for quick communication

**Photography-Specific**:
- Client photo delivery system (cloud storage/gallery)
- Permission management for using client photos in marketing
- Photography workshop scheduling and management
- Equipment rental inventory and booking
- Location database with optimal timing information

**Safety and Emergency**:
- Emergency contact collection and storage
- Medical history and fitness assessment
- Safety waiver and liability release management
- Emergency protocol documentation
- PSS tour notification system
- Real-time location sharing capability (for emergencies)

---

## Technical Constraints and Platform Preferences

### Explicitly Stated Technology Preferences (from Business Analysis)

**Website Platform**: WordPress with booking plugin
- Cost-effective and flexible
- Easy to manage for non-technical operator
- Professional appearance
- Booking calendar and payment integration
- Mobile-responsive design

**Booking System**: FareHarbor, Bokun, or similar tour booking platform
- Tour/activity-specific features
- Online booking and payment processing
- Calendar management
- Customer communication integration
- €300-600/year cost range

**Payment Processing**: Credit cards, PayPal, bank transfer
- Multiple payment options for customer convenience
- Secure payment handling
- International payment support

**Social Media Platforms** (Priority Order):
1. Instagram (primary marketing channel)
2. Facebook (secondary, community building)
3. YouTube (tertiary, long-form content)
4. TikTok (emerging, short-form viral potential)

**Communication Tools**:
- WhatsApp Business (primary customer communication)
- Email (booking confirmations, pre/post-tour communication)
- Phone (backup communication)

**Content Management and Storage**:
- Google Drive or Dropbox (photo storage and client delivery)
- Canva (DIY social media content creation)
- Lightroom Mobile (photo editing on the go)

**Financial Management**:
- Wave or QuickBooks (accounting and invoicing)
- Spreadsheets (budget tracking, tour logging, KPI dashboard)

### Technical Constraints

**Budget Constraints**:
- Initial technology investment: €500-800 (website, booking system setup)
- Annual recurring costs: €600-900 (hosting, booking platform, software subscriptions)
- Bootstrap approach preferred (low-cost solutions, DIY where possible)

**Operator Technical Capability**:
- Solo operator with moderate technical skills
- Can manage WordPress and social media
- Needs user-friendly, intuitive systems
- Limited time for complex technical management (5-10 hours/week for digital tasks)

**Infrastructure**:
- Cloud-based solutions preferred (accessible from anywhere)
- Mobile-friendly (operator often in field)
- Reliable and simple (minimal downtime or technical issues)
- Scalable as business grows

**Integration Requirements**:
- Website ↔ Booking system integration
- Booking system ↔ Payment processing integration
- Email marketing ↔ Customer database integration
- Social media ↔ Content management workflow
- Accounting ↔ Booking revenue integration

---

## Regulatory and Compliance Considerations

### Explicitly Mentioned Compliance Requirements

**Mountain Guiding Certification**:
- Mountain guide certification mandatory for operations
- First aid and wilderness emergency response certification
- Ongoing certification maintenance and renewals
- Documentation and proof for subsidy application and insurance

**Business Registration**:
- Individual entrepreneur or NGO/association registration
- Tax registration and compliance
- Business license for tourism operations

**Insurance Requirements**:
- Liability insurance (€500,000-€1,000,000 coverage)
- Accident insurance for participants
- Equipment insurance
- Professional indemnity insurance

**National Park Regulations**:
- Galičica National Park commercial operation permits
- Environmental protection compliance
- Group size and access restrictions
- Leave No Trace principles adherence

**Mountain Rescue Service (PSS) Coordination**:
- Tour schedule and participant reporting to PSS
- Emergency contact protocols
- Location information sharing for safety
- Coordination procedures for incidents

**Subsidy Program Compliance**:
- Use of funds according to stated budget allocation
- Reporting on tourism promotion activities and impact
- Documentation of participants and outcomes
- Potential audit compliance

**Data Privacy**:
- GDPR compliance for email marketing and customer data
- Customer data protection and security
- Permission management for using client photos
- Privacy policy and terms of service

**Safety and Liability**:
- Safety waiver and liability release forms
- Participant fitness and capability screening
- Medical information collection and confidentiality
- Emergency contact information management
- Incident reporting and documentation

---

## Scope Definition and Boundaries

### Explicit Scope Inclusions (from Business Analysis)

**In Scope - Year 1 MVP**:
- Website with tour information and online booking
- 5 tier tour offerings (sunrise/sunset, full-day, multi-day, workshops, private)
- Online payment processing
- Customer database and communication
- Basic partnership management (hotels, agencies, restaurants)
- Financial tracking and reporting
- Social media content management
- Safety protocol documentation
- Municipality impact reporting
- PSS tour coordination

**In Scope - Future Enhancements (Year 2-3)**:
- Mobile app for participants (tour info, photo delivery)
- Advanced analytics and business intelligence
- Automated marketing campaigns
- CRM with advanced segmentation
- Equipment rental inventory management
- Photography workshop scheduling system
- Partner portal for self-service
- Multi-language website (beyond English/Macedonian)

### Explicit Scope Exclusions

**Not in Scope**:
- E-commerce for physical products (equipment sales)
- Complex inventory management systems
- Multi-location/franchise management
- Advanced AI/ML features
- Real-time GPS tracking for all tours (only emergency use)
- Participant-to-participant social networking
- Complex workflow automation (keep simple for solo operator)
- Enterprise-grade features (not needed for Small Scale)

### System Boundaries

**Internal Systems** (Peaks & Pixels owns/manages):
- Website and booking system
- Customer database
- Financial records
- Content management (photos, blog, social media)
- Tour schedules and participant rosters
- Partnership records

**External Systems** (Integration points):
- Payment processors (Stripe, PayPal)
- Email service providers (Mailchimp, SendGrid)
- Social media platforms (Instagram, Facebook, YouTube, TikTok)
- Cloud storage (Google Drive, Dropbox)
- Accounting software (Wave, QuickBooks)
- PSS reporting system (pss.org.mk)
- Municipality reporting (may be manual/email-based)

---

## Data Requirements and Information Architecture

### Core Data Entities Identified

**1. Tours**
- Tour ID, name, description
- Tour type/tier (sunrise/sunset, full-day, multi-day, workshop, private)
- Duration, difficulty level, group size limits
- Pricing (standard, early bird, group discounts)
- Location(s), meeting point
- Included items (equipment, meals, transportation)
- Photography focus (landscape, astrophotography, wildlife, cultural, etc.)
- Season/availability (year-round, seasonal)
- Requirements (fitness level, equipment needed)

**2. Tour Instances/Schedules**
- Instance ID, tour ID
- Date and time
- Available slots, booked slots
- Status (open, fully booked, cancelled, completed)
- Weather conditions and decision log
- Guide assigned
- Actual participants
- Tour notes and outcomes

**3. Customers/Participants**
- Customer ID, name, email, phone
- Country, language preference
- Customer type (amateur photographer, content creator, adventure tourist, corporate)
- Booking history
- Preferences and notes
- Marketing consent
- Referral source
- Loyalty status and credits

**4. Bookings**
- Booking ID, customer ID, tour instance ID
- Booking date, tour date
- Number of participants, participant details
- Total price, payment status
- Payment method, transaction ID
- Special requests or notes
- Cancellation/rescheduling history
- Booking source (direct, partner referral, agency)

**5. Participants (per booking)**
- Participant name, age, contact
- Emergency contact information
- Medical conditions and fitness level
- Photography experience and equipment
- Dietary restrictions (for full-day tours)
- Waiver and liability release signed
- Photo permission consent

**6. Partners**
- Partner ID, partner type (hotel, agency, restaurant, transport)
- Business name, contact person, contact details
- Agreement terms, commission rate
- Payment details
- Partnership status (active, inactive)
- Performance metrics (referrals, bookings, revenue)

**7. Referrals**
- Referral ID, partner ID, customer ID
- Referral date, booking date
- Commission amount, payment status
- Attribution tracking

**8. Financial Transactions**
- Transaction ID, type (revenue, expense, commission payment)
- Date, amount, currency
- Category (tour revenue, equipment purchase, marketing, insurance, etc.)
- Payment method
- Related booking or partner
- Notes and documentation

**9. Content/Media**
- Media ID, type (photo, video, blog post)
- Title, description, tags
- Upload date, location
- Associated tour or location
- Client permission status (if client photo)
- Usage rights and attribution
- Social media posts using media

**10. Safety and Compliance**
- Equipment inspection logs
- Safety incident reports
- Weather decision logs
- Certification and permit records
- Insurance policy details
- PSS tour notifications and confirmations

---

## Integration Needs and Third-Party Services

### Identified Integration Requirements

**Payment Processing**:
- Stripe or PayPal integration for online payments
- Secure payment handling and PCI compliance
- Multi-currency support
- Refund and cancellation processing
- Payment confirmation webhooks

**Email Communication**:
- Transactional emails (booking confirmations, reminders, receipts)
- Marketing emails (newsletters, promotional campaigns)
- Automated email sequences (pre-tour, post-tour)
- Email template management
- Unsubscribe and preference management

**Social Media**:
- Instagram API for content posting and engagement tracking
- Facebook API for page management and event creation
- YouTube API for video uploads and channel management
- Social media scheduling tools (Buffer, Hootsuite, or similar)
- Analytics and performance tracking

**Cloud Storage**:
- Google Drive or Dropbox API for photo delivery
- Secure file sharing with customers
- Large file handling (photo collections)
- Access control and permissions

**Accounting**:
- Wave or QuickBooks integration for financial data
- Automated revenue recording from bookings
- Expense tracking and categorization
- Tax reporting and compliance

**Calendar and Scheduling**:
- Google Calendar integration for tour schedules
- Calendar sync for operator and participants
- Availability management

**Communication**:
- WhatsApp Business API for customer messaging
- SMS notifications for urgent communications
- Phone system integration (if applicable)

**Analytics**:
- Google Analytics for website traffic and conversion tracking
- Social media analytics APIs
- Custom KPI dashboard data aggregation

**PSS Reporting**:
- Integration with pss.org.mk reporting system (if API available)
- Automated tour schedule and participant reporting
- Emergency contact information sharing
- Fallback to manual reporting if no API

---

## Performance and Scalability Considerations

### Performance Requirements (Implied from Business Analysis)

**Website Performance**:
- Page load time: <3 seconds (standard for tourism websites)
- Mobile performance: Optimized for mobile devices (70%+ of users)
- Booking process: <2 minutes from selection to confirmation
- Image loading: Optimized for photography gallery (lazy loading, compression)

**Booking System**:
- Real-time availability updates
- Concurrent booking handling (prevent overbooking)
- Payment processing: <30 seconds for transaction completion
- Booking confirmation: Immediate email delivery

**Customer Database**:
- Customer lookup: <1 second
- Booking history retrieval: <2 seconds
- Search and filtering: <3 seconds

**Reporting**:
- Dashboard load time: <5 seconds
- Report generation: <10 seconds for standard reports
- Data export: <30 seconds for large datasets

### Scalability Requirements

**Year 1 Capacity (Solo Operator)**:
- 50-120 tours annually
- 250-500 participants
- 100-300 bookings (some multi-participant)
- 5-10 active partnerships
- 1,000-2,000 website visitors/month

**Year 2-3 Growth Projection**:
- 100-250 tours annually (with additional guides)
- 500-1,500 participants
- 300-800 bookings
- 10-20 active partnerships
- 2,000-5,000 website visitors/month

**System Scalability**:
- Database: Handle 5,000+ customer records
- Bookings: Support 1,000+ bookings annually
- Media storage: 100GB-500GB for photo galleries
- Email: 10,000+ emails/month (transactional + marketing)
- Concurrent users: 50-100 simultaneous website visitors

---

## Security and Privacy Requirements

### Security Considerations (from Business Analysis and Regulatory Context)

**Data Protection**:
- Secure storage of customer personal information
- Encryption of sensitive data (payment info, medical info)
- Secure transmission (HTTPS/SSL for all communications)
- Regular backups and disaster recovery
- Access control and authentication

**Payment Security**:
- PCI DSS compliance for payment processing
- Tokenization of payment information (no storage of card details)
- Secure payment gateway integration
- Fraud detection and prevention

**User Authentication**:
- Secure login for customer accounts
- Password strength requirements
- Password reset functionality
- Session management and timeout
- Two-factor authentication (optional for admin)

**Privacy Compliance**:
- GDPR compliance for EU customers
- Privacy policy and terms of service
- Cookie consent and management
- Data retention and deletion policies
- Right to access and data portability

**Photo and Content Permissions**:
- Explicit consent for using client photos in marketing
- Model release forms for identifiable individuals
- Copyright and usage rights management
- Opt-out capability for photo sharing

**Safety and Medical Information**:
- Confidential storage of medical information
- Emergency contact access controls
- Secure sharing with emergency services (PSS) when needed
- Waiver and liability release secure storage

---

## User Workflows and Business Processes

### Primary User Workflows Identified

**Workflow 1: Tour Discovery and Booking (Customer)**
1. Customer discovers Peaks & Pixels (social media, partner referral, search)
2. Customer browses website, views tour offerings and gallery
3. Customer selects tour type and checks availability
4. Customer selects date and number of participants
5. Customer provides participant information
6. Customer completes payment
7. Customer receives booking confirmation
8. Customer receives pre-tour information and reminders
9. Customer attends tour
10. Customer receives photos and post-tour communication
11. Customer leaves review and provides feedback

**Workflow 2: Tour Operations (Operator)**
1. Operator creates tour schedule and opens availability
2. Operator receives booking notification
3. Operator confirms booking and sends pre-tour information
4. Operator monitors weather and makes go/no-go decision
5. Operator prepares equipment and logistics
6. Operator conducts pre-tour safety briefing
7. Operator leads tour and provides photography instruction
8. Operator documents tour and collects participant feedback
9. Operator delivers photos to participants
10. Operator requests review and testimonial
11. Operator logs tour completion and outcomes

**Workflow 3: Partnership Referral (Hotel Partner)**
1. Hotel guest inquires about mountain activities
2. Hotel staff recommends Peaks & Pixels tour
3. Hotel staff provides brochure or directs to website
4. Guest books tour (online or with hotel assistance)
5. Hotel staff logs referral in system
6. Booking is attributed to hotel partner
7. Commission is calculated and tracked
8. Hotel receives commission payment (monthly/quarterly)

**Workflow 4: Emergency Response (Safety Critical)**
1. Incident or emergency occurs during tour
2. Operator assesses situation and severity
3. Operator administers first aid if needed
4. Operator contacts emergency services (PSS, ambulance)
5. Operator provides location and participant information
6. Operator coordinates rescue or evacuation
7. Operator notifies participant emergency contacts
8. Operator documents incident thoroughly
9. Operator reports to insurance and authorities
10. Operator conducts incident review and process improvement

**Workflow 5: Municipality Reporting (Compliance)**
1. Operator tracks tourism promotion metrics throughout quarter
2. Operator generates impact report (participants, reach, partnerships, media)
3. Operator compiles supporting documentation and evidence
4. Operator submits report to Municipality tourism department
5. Municipality reviews and acknowledges report
6. Operator maintains records for potential audit

---

## Edge Cases and Error Scenarios

### Identified Edge Cases

**Booking and Scheduling**:
- Customer attempts to book tour that just became fully booked
- Customer books for date that operator later needs to cancel (personal emergency)
- Customer requests special accommodations (disability, dietary restrictions)
- Group booking exceeds maximum group size
- Customer books wrong date or tour type by mistake
- Last-minute booking (within 24 hours of tour)

**Payment and Financial**:
- Payment fails or is declined during booking
- Customer requests refund after cancellation deadline
- Partial refund for rescheduled tour
- Currency conversion issues for international customers
- Commission dispute with partner
- Subsidy fund accounting discrepancies

**Weather and Safety**:
- Tour cancelled due to weather after customers already traveling
- Weather deteriorates during tour requiring early return
- Participant injury or medical emergency during tour
- Participant fitness level inadequate for selected tour
- Equipment failure during tour
- Lost or separated participant

**Communication**:
- Customer doesn't receive booking confirmation email
- Customer misses pre-tour information and arrives unprepared
- Language barrier with international customer
- Customer unreachable on tour day
- Emergency contact unreachable during incident

**Partnership**:
- Partner refers customer but attribution is unclear
- Partner provides incorrect information to customer
- Partner relationship terminates mid-season
- Commission payment dispute

**Content and Privacy**:
- Customer requests removal of their photo from marketing
- Copyright claim on posted content
- Negative review or social media complaint
- Data breach or privacy incident

---

## Clarifying Questions for Requirements Refinement

### Business Process Questions

1. **Booking Modifications**: What is the policy for customers who want to change their booking date or tour type after confirmation? Full flexibility, fees, or restrictions?

2. **Group Bookings**: For corporate or large group bookings, is there a special process (custom quotes, contracts) or do they use the standard booking system?

3. **Equipment Rental**: How is equipment rental managed? Is it added during booking, requested separately, or handled on-site? What is the inventory and availability management process?

4. **Multi-Day Tours**: For multi-day expeditions, how are logistics managed (transportation, camping equipment, meals)? Are there additional booking steps or requirements?

5. **Cancellation and Refunds**: What are the specific cancellation windows and refund percentages? How are weather cancellations handled differently from customer cancellations?

6. **Payment Timing**: Is full payment required at booking, or is deposit + balance an option? When is payment processed for partner bookings (agencies)?

### Partnership Questions

7. **Partner Onboarding**: What is the process for new partners to join? Is there an application, agreement signing, training? Who approves?

8. **Referral Attribution**: How are partner referrals tracked and attributed? Unique codes, links, manual logging? What if customer mentions partner but books directly?

9. **Commission Payment**: When and how are commissions paid to partners? Monthly, quarterly, per booking? Automated or manual? What documentation is provided?

10. **Partner Access**: Do partners need login access to any system (view their referrals, commission status)? Or is everything communicated via email/reports?

### Safety and Compliance Questions

11. **PSS Reporting Timing**: When must tours be reported to PSS (pss.org.mk)? Before tour (advance notice), day of, or after? What specific information is required?

12. **Participant Screening**: What is the process for assessing participant fitness and capability? Questionnaire during booking, phone call, on-site assessment? Who makes go/no-go decisions?

13. **Waiver and Liability**: When are waivers signed? During booking (electronic), before tour (on-site), or both? What happens if participant refuses to sign?

14. **Emergency Protocols**: What are the specific steps for different emergency scenarios (injury, lost participant, severe weather)? Are there documented protocols and checklists?

15. **Insurance Claims**: What is the process for filing insurance claims if incident occurs? What documentation is required? Who handles?

### Content and Marketing Questions

16. **Photo Permissions**: How are photo permissions obtained? During booking (checkbox), separate consent form, verbal on tour? Can customers opt-out later?

17. **Photo Delivery**: How are photos delivered to customers? Email links, cloud storage, physical prints? What is the timeline (immediate, within days, weeks)?

18. **Social Media Content**: Who creates social media content? Operator only, or do partners/customers contribute? Is there a content calendar or approval process?

19. **Review Management**: Where are reviews collected (Google, TripAdvisor, Facebook, website)? Is there a process for responding to negative reviews?

20. **Website Content Updates**: How frequently is website content updated (tour descriptions, pricing, blog posts)? Who is responsible? Is there a CMS workflow?

### Technical Questions

21. **Booking System Selection**: Has a specific booking platform been selected (FareHarbor, Bokun, other), or is this still to be determined? What are the must-have features?

22. **Payment Processing**: Which payment processors will be integrated (Stripe, PayPal, both)? Are there preferences based on fees, features, or customer preferences?

23. **Customer Accounts**: Are customer accounts required for booking, or is guest checkout allowed? What information is stored in customer profiles?

24. **Mobile App**: Is a mobile app planned for Year 1, or is mobile-responsive website sufficient initially? What functionality would mobile app provide?

25. **Data Backup**: What is the backup strategy for customer data, bookings, financial records? Automated daily, manual, cloud provider backups?

### Reporting and Analytics Questions

26. **Municipality Reporting**: What specific metrics and format does Municipality require for subsidy impact reporting? Is there a template or standard format?

27. **Financial Reporting**: What financial reports are needed? By tour type, by month, by booking source? What level of detail?

28. **KPI Dashboard**: What are the most important KPIs to track daily/weekly? What should be visible at a glance?

29. **Partner Performance**: How is partner performance measured and reported? What metrics matter (referral count, conversion rate, revenue generated)?

30. **Customer Analytics**: What customer insights are most valuable? Repeat rate, satisfaction scores, booking patterns, demographics?

---

## Discovery Mode Summary

**Application Type**: Service-based tourism business with online booking and operations management  
**Primary Users**: Tour participants (4 segments), business operator, partners, regulatory oversight  
**Core Functionality**: Tour discovery/booking, operations management, customer relationship, partnership management, financial tracking, safety/compliance, reporting  
**Scale**: Small Scale (S) - Solo operator Year 1, potential small team Year 2-3  
**Technical Approach**: Cloud-based, mobile-friendly, integrated third-party services, bootstrap budget  
**Critical Requirements**: Safety and compliance, payment processing, booking management, customer communication, municipality reporting, PSS coordination

**Key Complexity Factors**:
- Multiple user types with different needs and access levels
- Safety-critical operations requiring rigorous protocols
- Regulatory compliance (certifications, permits, reporting)
- Partnership ecosystem with referral tracking and commissions
- Content management for marketing (photos, social media, blog)
- Financial tracking with multiple revenue streams and expense categories

**Primary Challenges**:
- Solo operator managing all aspects (need simple, efficient systems)
- Bootstrap budget requiring cost-effective solutions
- Safety and emergency management (zero tolerance for incidents)
- Seasonal operations with cash flow implications
- Building trust and reputation as new market entrant

**Next Steps for Conceptualize Mode**:
- Brainstorm functional requirement categories and epics
- Explore user persona details and permission models
- Consider integration approaches and system architecture options
- Evaluate edge cases and error handling strategies
- Propose non-functional requirement frameworks

---

[END OF DISCOVERY MODE]

**Status**: Discovery phase complete. Comprehensive understanding of business context, user types, functional requirements, technical constraints, compliance needs, and data requirements documented. 30 clarifying questions identified for requirements refinement. Ready to proceed to CONCEPTUALIZE mode upon user signal.


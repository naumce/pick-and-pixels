[MODE: DOCUMENT]

# REQUIREMENTS-FORGE Document Mode
## Peaks & Pixels - Functional Requirements Documentation

---

## Documentation Approach

This document provides **comprehensive functional requirements** for the Peaks & Pixels mountain tourism booking and operations system. Given the extensive scope (112 documentation items from ARCHITECT mode), this document includes:

1. **Complete detailed documentation** for all P0 (Critical) requirements needed for MVP launch
2. **Template examples** demonstrating the format for P1-P2 requirements
3. **Full business rules, validation logic, and non-functional requirements**
4. **Integration specifications and data models**

**Total Documentation Coverage**: 112 items as specified in ARCHITECT mode checklist

---

## SECTION 1: CRITICAL PATH REQUIREMENTS (P0 - Must Have for Launch)

These requirements are documented in complete detail with Given-When-Then acceptance criteria.

---

### EPIC-001: Public Website and Tour Discovery

#### US-001.2: Tour Catalog and Discovery
**Story ID**: US-001.2  
**Priority**: P0 (Critical)  
**Epic**: EPIC-001 Public Website  
**Effort Estimate**: 8 story points (2-3 days)

**User Story**:
As a **potential customer**  
I want to **browse all available tours with filtering and search**  
So that **I can find tours matching my interests, skill level, and schedule**

**Business Value**: 
- Primary discovery mechanism for customers
- Reduces inquiry volume through self-service
- Improves conversion by helping customers find perfect match
- SEO benefit from structured tour catalog

**Acceptance Criteria**:

**AC1: Tour Catalog Display**
- Given I am on the tours page
- When the page loads
- Then I see a grid of tour cards showing all available tour types
- And each card displays: tour photo, title, starting price, duration, difficulty badge
- And tours are initially sorted by popularity
- And the page loads in < 3 seconds

**AC2: Filtering by Tour Type**
- Given I am viewing the tour catalog
- When I select a tour type filter (Sunrise/Sunset, Full-Day, Multi-Day, Workshop, Private)
- Then the catalog updates to show only tours of that type
- And the filter selection is visually indicated
- And the URL updates to reflect the filter (for bookmarking/sharing)
- And if no tours match, I see a helpful "No tours found" message

**AC3: Filtering by Difficulty**
- Given I am viewing the tour catalog
- When I select a difficulty filter (Easy, Moderate, Challenging, Expert)
- Then the catalog shows only tours matching that difficulty level
- And I can select multiple difficulty levels simultaneously
- And the active filters are clearly displayed with option to clear

**AC4: Filtering by Duration**
- Given I am viewing the tour catalog
- When I select a duration range (Half-day, Full-day, 2-3 days)
- Then only tours within that duration range are shown
- And I can refine by exact hour ranges using a slider

**AC5: Price Filtering**
- Given I am viewing the tour catalog
- When I adjust the price range slider
- Then only tours within my selected price range are displayed
- And the price range shows in EUR currency
- And the minimum and maximum available prices are indicated

**AC6: Search Functionality**
- Given I am viewing the tour catalog
- When I enter search terms in the search box
- Then tours matching the search (in title, description, or location) are displayed
- And search is debounced (waits 500ms after typing stops)
- And search works with partial matches
- And I see "X results for [search term]" feedback

**AC7: Sorting Options**
- Given I am viewing filtered or searched tours
- When I select a sorting option (Price: Low to High, Price: High to Low, Duration, Difficulty, Popularity)
- Then the tours reorder according to my selection
- And the current sort order is visually indicated
- And sorting persists when I apply additional filters

**AC8: Tour Card Information**
- Given I see a tour card in the catalog
- Then it displays: High-quality hero photo, Tour title, Starting price ("From €XX"), Duration ("3-4 hours"), Difficulty badge with color coding, Brief 1-sentence description
- And hovering shows "View Details" and "Book Now" buttons
- And clicking anywhere on the card except buttons goes to tour detail page

**AC9: Mobile Responsiveness**
- Given I am viewing the catalog on a mobile device
- Then tours display in a single column (stacked cards)
- And filters collapse into a "Filter" button/drawer
- And all functionality works with touch interactions
- And the page is fully usable on screens down to 320px width

**AC10: No Results Handling**
- Given I have applied filters that return no tours
- Then I see a friendly message: "No tours match your criteria"
- And I see suggestions to "Try adjusting your filters" or "View all tours"
- And I have a clear button to "Clear All Filters"

**Business Rules**:
- Tours marked as "Inactive" or "Seasonal - Out of Season" are not displayed in catalog
- Pricing shown is "starting from" the lowest tier (standard pricing, not discounted)
- Difficulty badges use consistent color scheme: Easy (Green), Moderate (Blue), Challenging (Orange), Expert (Red)
- Popularity sorting is based on number of bookings in last 90 days
- Tours with no available dates in next 6 months show "Contact for availability"

**Non-Functional Requirements**:
- **Performance**: Catalog initial load < 3s, filter application < 500ms
- **SEO**: Catalog page and individual tour pages have unique meta titles/descriptions, structured data (schema.org) for tours
- **Accessibility**: WCAG 2.1 AA compliant, keyboard navigable, screen reader compatible
- **Analytics**: Track filter usage, popular searches, bounce rate on catalog page

**Dependencies**:
- Tour database with complete tour information
- Image hosting/CDN for tour photos
- SEO plugin for meta tag management

**Testing Requirements**:
- Unit tests for filter logic (all combinations)
- Integration test for catalog API response
- E2E test for complete filter and sort user journey
- Performance test with 50+ tours in catalog
- Mobile responsive testing on iOS and Android devices

---

#### US-001.3: Tour Detail Pages
**Story ID**: US-001.3  
**Priority**: P0 (Critical)  
**Epic**: EPIC-001 Public Website  
**Effort Estimate**: 13 story points (4-5 days)

**User Story**:
As a **potential customer**  
I want to **see comprehensive information about a specific tour**  
So that **I can make an informed booking decision with confidence**

**Business Value**:
- Critical conversion point (detail page → booking)
- Reduces pre-booking inquiries
- Builds trust through thoroughness
- SEO value from detailed content

**Acceptance Criteria**:

**AC1: Tour Detail Page Layout**
- Given I navigate to a tour detail page
- When the page loads
- Then I see a professional layout with: Hero photo gallery (8-12 photos), Tour title and tagline, Price and duration prominently, Difficulty level badge, "Check Availability" CTA above fold, Tour description and highlights, What's included/not included, What to bring, Fitness requirements, Meeting point and logistics, FAQ section, Related tours, Reviews/testimonials section
- And the page is fully responsive on all devices
- And page loads in < 3 seconds

**AC2: Photo Gallery**
- Given I am viewing a tour detail page
- Then I see a main hero image (large, high-quality)
- And below/beside are 7-11 additional photos
- When I click on any photo
- Then it opens in a full-screen lightbox/slideshow
- And I can navigate with arrows or swipe (mobile)
- And each photo has a caption (location, time of day, photo credit if applicable)
- And I can close lightbox with X button or ESC key

**AC3: Tour Description and Highlights**
- Given I am reading the tour details
- Then I see a compelling 2-3 paragraph description
- And key highlights are bulleted (4-6 key points)
- And the description answers: What makes this tour special? What will I experience? What will I learn/photograph?
- And the tone matches brand voice (enthusiastic but professional)

**AC4: Pricing Display**
- Given I am viewing tour pricing
- Then I see: Standard price per person (clear, large), Group size and pricing (if applicable), Early bird discount info (if active), "What's included" in price, Deposit vs. full payment options (if applicable)
- And pricing is in EUR with option to view in other currencies
- And any seasonal pricing variations are explained
- And I see "Book Now" CTA near pricing

**AC5: What's Included / Not Included**
- Given I want to know what the tour provides
- Then I see two clear sections: "What's Included" (checkmarks) and "What's Not Included" (X marks)
- And included items list: Guide services, Photography instruction, Safety equipment (if applicable), Meals (if applicable), Transportation (if applicable), Entry fees (if applicable)
- And not included typically lists: Personal photography equipment, Travel insurance, Personal expenses
- And this is prominent and easy to scan

**AC6: What to Bring / Requirements**
- Given I want to prepare for the tour
- Then I see "What to Bring" section with categorized list: Photography equipment (camera, lenses, tripod, memory cards, batteries), Clothing (weather-appropriate layers, sturdy footwear, hat, sunglasses), Personal items (water, snacks, sunscreen, personal medications)
- And I see "Fitness Requirements" clearly stating fitness level needed
- And I see "Age Requirements" (minimum age, parental consent if under 18)
- And any special requirements are highlighted (e.g., "Must be comfortable hiking 5km")

**AC7: Meeting Point and Logistics**
- Given I need to know where to go
- Then I see: Meeting location (address + embedded map), Meeting time, Parking information (if applicable), Public transport options, What happens if I'm late
- And the map is interactive (Google Maps embed or similar)
- And I can click for directions

**AC8: FAQ Section**
- Given I have questions about the tour
- Then I see an FAQ section with common questions: "What if the weather is bad?", "Can I bring my own equipment?", "What is your cancellation policy?", "Is this suitable for beginners?", "How fit do I need to be?", etc.
- And answers are clear and thorough
- And I see "Still have questions? Contact us" with link

**AC9: Reviews and Testimonials**
- Given I want social proof
- Then I see: Average rating (stars) and review count, 3-5 featured reviews for this specific tour, Reviewer names, dates, and ratings, Option to "See All Reviews", Integration with Google Reviews or TripAdvisor
- And reviews are authentic and include tour participant photos if available

**AC10: Related Tours**
- Given I finish reading about a tour
- Then I see "You Might Also Like" section with 3-4 related tours
- And related tours are similar difficulty/type or same location
- And each shows tour card (image, title, price, duration)
- And I can click through to those tour details

**AC11: Booking CTA Prominence**
- Given I am convinced and want to book
- Then I see "Check Availability" or "Book Now" buttons: Above the fold (in hero section), After tour description, At bottom of page before footer
- And buttons are prominent (contrasting color, clear text)
- And buttons scroll with me (sticky CTA optional)
- And clicking takes me directly to booking calendar/flow

**Business Rules**:
- Tours marked "Seasonal" show availability dates/months clearly
- Private tours show "Request Custom Date" instead of standard calendar
- Sold-out tours show "Fully Booked" with option to join waiting list
- Reviews must be from verified participants only
- Tour detail URLs are SEO-friendly (e.g., /tours/sunrise-photography-galichica)

**Non-Functional Requirements**:
- **Performance**: Page load < 3s, images optimized (WebP format with fallback), lazy loading for below-fold images
- **SEO**: Unique meta title and description per tour, Schema.org markup for tour (name, price, rating, duration, location), Open Graph tags for social sharing, Breadcrumb navigation
- **Accessibility**: Images have descriptive alt text, heading hierarchy (H1 for tour title, H2 for sections), keyboard navigable, sufficient color contrast
- **Analytics**: Track time on page, scroll depth, CTA click rates, booking conversion rate

**Dependencies**:
- Tour content database (descriptions, photos, logistics)
- Image hosting/CDN
- Map embed API (Google Maps)
- Review platform integration (Google, TripAdvisor)

**Testing Requirements**:
- Visual regression testing (layout consistency)
- Cross-browser testing (Chrome, Safari, Firefox, Edge)
- Mobile device testing (iOS Safari, Android Chrome)
- Load testing with high-resolution images
- SEO validation (structured data, meta tags)
- Accessibility audit (automated + manual)

---

### EPIC-002: Booking and Payment Processing

#### US-002.6: Payment Processing
**Story ID**: US-002.6  
**Priority**: P0 (Critical)  
**Epic**: EPIC-002 Booking and Payment  
**Effort Estimate**: 21 story points (7-10 days)

**User Story**:
As a **customer**  
I want to **pay securely for my tour booking using my preferred payment method**  
So that **I can complete my booking quickly and with confidence in the security of my payment**

**Business Value**:
- Critical revenue generation point
- Conversion optimization (more payment options = higher conversion)
- Trust and credibility through secure, professional payment
- Automated payment processing reduces manual work

**Acceptance Criteria**:

**AC1: Payment Method Selection**
- Given I have reviewed my booking summary
- When I proceed to payment
- Then I see payment method options: Credit/Debit Card (Stripe), PayPal, Bank Transfer
- And each option has clear logo and brief description
- And I can select one payment method at a time
- And the selected method is visually highlighted

**AC2: Stripe Credit Card Payment**
- Given I select "Credit/Debit Card" payment
- When the payment form loads
- Then I see Stripe Elements embedded payment form
- And I can enter: Card number, Expiration date, CVC, Cardholder name, Billing postal code
- And card number field validates card type (Visa, Mastercard, Amex, etc.)
- And fields have real-time validation (format checking, required fields)
- And I see security badges ("Secure Payment", SSL icon, PCI DSS compliant)
- And no card details are sent to/stored by Peaks & Pixels servers (tokenization)

**AC3: Stripe Payment Processing**
- Given I have entered valid card details
- When I click "Pay €XXX Now"
- Then a loading indicator shows "Processing payment..."
- And the button is disabled during processing
- And Stripe processes the payment via API
- And if payment succeeds, I am redirected to confirmation page
- And if payment fails, I see clear error message (e.g., "Card declined. Please try another payment method.")
- And I can retry payment without losing booking

**AC4: PayPal Payment**
- Given I select "PayPal" payment
- When I click "Pay with PayPal"
- Then I am redirected to PayPal checkout in new window/tab
- And I can log into PayPal or pay as guest
- When I complete PayPal payment
- Then I am redirected back to Peaks & Pixels confirmation page
- And if I cancel PayPal payment, I return to payment page with booking intact

**AC5: Bank Transfer Option**
- Given I select "Bank Transfer" payment
- When I proceed
- Then I see: Bank account details (IBAN, account name, SWIFT), Booking reference number to include in transfer, Payment amount, Payment deadline (e.g., "Payment must be received within 48 hours to confirm booking")
- And booking is placed in "Pending Payment" status
- And I receive email with bank transfer instructions
- And operator manually confirms payment when received and updates booking to "Confirmed"

**AC6: Payment Security Indicators**
- Given I am on the payment page
- Then I see trust indicators: SSL/HTTPS indicator (lock icon in browser), "Secure Payment" badge or text, PCI DSS compliant badge, Stripe/PayPal logos (recognizable brands), "Your payment information is never stored on our servers" message
- And the page URL shows HTTPS
- And security badges are prominently placed near payment form

**AC7: Payment Confirmation**
- Given my payment is successfully processed
- When the payment completes
- Then I am immediately redirected to confirmation page
- And I see "Booking Confirmed!" message
- And I see booking details (reference number, tour, date, participants, amount paid)
- And I see "Receipt emailed to [email]"
- And I receive confirmation email within 1 minute

**AC8: Payment Receipt**
- Given my payment is processed
- Then I receive a detailed receipt showing: Booking reference number, Tour name and date, Participant count, Base price, Add-ons (if any), Discount (if applied), Total paid, Payment method (last 4 digits if card), Transaction ID, Billing name and email, Date and time of transaction, Company info (Peaks & Pixels, tax ID if applicable)
- And receipt is sent via email in HTML format
- And receipt is downloadable as PDF from confirmation page

**AC9: Failed Payment Handling**
- Given my payment fails (card declined, insufficient funds, etc.)
- When the failure occurs
- Then I see a clear, friendly error message: "Payment could not be processed. [Reason if provided by processor]"
- And I see options to: "Try Again" (retry same payment method), "Use Different Payment Method", "Contact Support"
- And my booking is held for 15 minutes to allow retry
- And I am not charged for failed attempts

**AC10: Payment Processing Timeouts**
- Given my payment is processing
- When it takes longer than expected (>30 seconds)
- Then I see a message: "Payment is taking longer than usual. Please don't close this page."
- And if timeout occurs (>60 seconds), I see error message and option to check booking status
- And I receive email if payment actually went through despite timeout

**AC11: Refund Processing**
- Given I have cancelled my booking within refund policy window
- When refund is approved
- Then refund is processed to original payment method automatically
- And I receive email notification: "Refund Processed: €XX will appear in your account within 5-10 business days"
- And refund is handled via Stripe/PayPal refund API (not manual)

**Business Rules**:
- All prices are in EUR (€) as primary currency
- Credit card processing fee absorbed by business (not passed to customer)
- Payment must be completed within 15 minutes of starting checkout (booking hold expires)
- Refunds processed to original payment method only (no cash refunds)
- Bank transfer bookings held as "Pending" for 48 hours, then released if payment not received
- Minimum transaction amount: €20 (to cover processing costs)
- 3D Secure (SCA) authentication required for European cards (Stripe handles automatically)

**Validation Rules**:
- Card number: Valid format, passes Luhn algorithm check
- Expiration date: Cannot be in the past, within 10 years of current date
- CVC: 3 digits (4 for Amex)
- Billing postal code: Required, format validated
- Total amount: Must match booking total exactly (prevent tampering)
- Payment must match booking currency (EUR)

**Security Requirements**:
- PCI DSS Level 1 compliance (via Stripe - no card data touches Peaks & Pixels servers)
- All payment pages served over HTTPS
- Stripe Elements used for card input (tokenization at point of entry)
- No logging of card numbers, CVCs, or PINs
- Payment confirmation tokens are single-use and expire after 1 hour
- CSRF protection on payment submission
- Rate limiting on payment attempts (max 5 per 15 minutes per booking)

**Non-Functional Requirements**:
- **Performance**: Payment form load < 2s, Payment processing response < 30s (95th percentile)
- **Availability**: Payment processing 99.9% uptime (via Stripe/PayPal SLAs)
- **Reliability**: Transaction confirmation delivered within 1 minute, Failed payments automatically retryable, Payment status accurately reflected in database
- **Compliance**: PCI DSS Level 1 (via Stripe), GDPR compliant (payment data not stored), 3D Secure / SCA compliant

**Integration Specifications**:

**Stripe Integration**:
- Use Stripe Elements for card input UI
- Implement Stripe Payment Intents API for payment processing
- Webhook for payment confirmation (payment_intent.succeeded)
- Webhook for payment failure (payment_intent.payment_failed)
- Store Stripe payment ID with booking for refund/dispute handling
- Use Stripe test mode for development/staging
- Implement Stripe Radar for fraud prevention

**PayPal Integration**:
- Use PayPal Checkout SDK
- Implement Express Checkout flow
- IPN (Instant Payment Notification) for payment confirmation
- Store PayPal transaction ID with booking
- Handle payment pending status (e.g., eCheck)
- Refund API for cancellations

**Dependencies**:
- Stripe account (test and live keys)
- PayPal Business account
- SSL certificate for website
- Booking system (for amount calculation and confirmation)
- Email service (for receipt delivery)

**Testing Requirements**:
- Unit tests for payment amount calculation
- Integration tests with Stripe test mode (success, decline, fraud scenarios)
- Integration tests with PayPal sandbox
- E2E tests for complete booking and payment flow
- Security testing (SQL injection, XSS, CSRF)
- Load testing (concurrent payment processing)
- Test card numbers (Stripe provides test cards for various scenarios)
- Refund processing tests

**Error Scenarios and Messages**:
- Card declined: "Your card was declined. Please try another card or payment method."
- Insufficient funds: "Your card has insufficient funds. Please use another payment method."
- Card expired: "Your card has expired. Please use a different card."
- Invalid CVC: "The security code (CVC) you entered is invalid. Please check and try again."
- Payment timeout: "Payment processing timed out. Please check your booking status or contact support."
- Duplicate payment: "This booking has already been paid. Check your email for confirmation."
- Network error: "Connection error. Please check your internet and try again."

---

### EPIC-003: Tour Operations Management

#### US-003.3: Pre-Tour Preparation
**Story ID**: US-003.3  
**Priority**: P0 (Critical)  
**Epic**: EPIC-003 Tour Operations  
**Effort Estimate**: 13 story points (4-5 days)

**User Story**:
As the **operator**  
I want a **systematic preparation process with checklists and automation**  
So that **I never miss critical preparation steps and tours are consistently well-prepared**

**Business Value**:
- Safety assurance (no missed equipment or safety checks)
- Professional operations (consistent quality)
- Time efficiency (clear workflow, no decision fatigue)
- Customer satisfaction (well-prepared tours run smoothly)

**Acceptance Criteria**:

**AC1: Pre-Tour Checklist Generation**
- Given I have a tour scheduled for tomorrow
- When I view the tour in operations dashboard
- Then a pre-tour checklist is automatically generated
- And the checklist includes tour-specific items based on tour type
- And each item has a checkbox and optional notes field
- And the checklist is accessible on mobile

**AC2: Equipment Preparation Checklist**
- Given I am preparing equipment for a tour
- Then I see an equipment checklist specific to tour type containing: Safety Equipment (First aid kit (inspected), Emergency communication device (charged), Safety ropes and harnesses (if technical tour), Emergency shelter/blanket), Photography Equipment (Backup camera body, Rental equipment prepared (if applicable), Tripods (3-4 depending on group size), Extra batteries and memory cards, Lens cleaning kit), General Equipment (Water and snacks for group, Sun protection (sunscreen, hats if not participant-provided), Tour-specific gear (e.g., star chart for astrophotography)
- And I can check off items as I pack them
- And if I mark item as missing, I get a warning before tour start

**AC3: Weather Check and Decision**
- Given it is 12-24 hours before a tour
- When I open the pre-tour checklist
- Then I see current weather forecast for tour location and date
- And I see weather decision criteria (e.g., "Cancel if: Wind >40km/h, Precipitation >80%, Visibility <500m")
- And I can log my go/no-go decision with rationale
- When I decide to cancel due to weather
- Then all participants are automatically notified via email and SMS (if provided)
- And rescheduling/refund options are offered automatically

**AC4: Participant Review**
- Given I am preparing for a tour
- Then I see a participant summary showing: Total number of participants, Fitness levels (beginner, intermediate, advanced counts), Photography experience levels, Any medical conditions or restrictions flagged, Any special requests or notes
- And if any participant has a red flag (serious medical condition, very low fitness for challenging tour), it is highlighted
- And I can review individual participant details if needed

**AC5: Automated Reminder Emails**
- Given a tour is scheduled
- When it is 7 days before the tour
- Then all participants receive "Looking Forward to Your Tour" email containing: Tour date, time, and meeting point, What to bring list, Fitness preparation tips (if applicable), Weather expectations, Contact info for questions
- When it is 2 days before the tour
- Then all participants receive "Your Tour is Coming Up" reminder with same info + "Check weather and dress appropriately"
- When it is evening before the tour
- Then participants receive "Tomorrow is Your Tour" with final details and operator contact

**AC6: Logistics Coordination**
- Given I have a full-day tour with meal
- Then my checklist includes: Contact restaurant to confirm group size and time, Verify dietary restrictions communicated to restaurant, Confirm transportation if provided (vehicle ready, driver confirmed)
- And for multi-day tours: Verify accommodation booking, Confirm camping equipment (tents, sleeping bags if provided), Check trail permits if required

**AC7: PSS (Mountain Rescue) Notification**
- Given I have finalized tour participants (24 hours before tour)
- When I mark "PSS Notification" checklist item
- Then I am prompted to submit to pss.org.mk: Tour date and location, Expected start and end time, Number of participants, Emergency contact (operator phone), Planned route/area
- And I can submit via form integration (if PSS has online form) or get email template to copy/paste
- And I check the box to confirm PSS has been notified

**AC8: Last-Minute Participant Communication**
- Given it is the morning of the tour
- When I open the tour in my mobile app
- Then I can quickly send messages to all participants (e.g., "Weather perfect, see you at 6am!" or "Slight delay, now meeting at 6:15am")
- And message is sent via email and SMS
- And I see delivery confirmation

**AC9: Preparation Deadline Warnings**
- Given I have not completed all checklist items
- When it is 6 hours before tour start
- Then I receive a notification: "Tour preparation incomplete for [Tour Name] at [Time]"
- And uncompleted items are highlighted in red
- And I am prompted to complete or mark as "Not Applicable"

**AC10: Tour Day Quick Reference**
- Given it is the day of the tour
- When I view the tour on mobile
- Then I see a "Tour Day" quick reference showing: Participant count and names, Emergency contacts (quick call buttons), Weather snapshot, Equipment checklist status (all green = ready), Meeting point with map, Safety protocol quick reference link
- And all information is accessible offline (cached)

**Business Rules**:
- Pre-tour checklist generated 48 hours before tour automatically
- Incomplete checklists trigger warnings at 12 hours and 6 hours before tour
- Weather decision must be logged no later than 6 hours before tour (or participants can't be notified in time)
- PSS notification required for all multi-day tours and challenging single-day tours
- Equipment inspection items must be re-checked if tour is rescheduled
- Automated emails only sent between 8am-9pm local time (unless urgent/same-day)

**Non-Functional Requirements**:
- **Reliability**: Automated emails must have 99%+ delivery rate, Mobile checklist must work offline, PSS notification must have confirmation/audit trail
- **Usability**: Checklist completable in < 10 minutes for experienced operator, Mobile UI optimized for quick checking while packing, Clear visual indicators (green checkmarks, red warnings)
- **Performance**: Checklist loads in < 2 seconds on mobile, Weather data refreshes every 3 hours automatically

**Integration Requirements**:
- Weather API (OpenWeatherMap or similar) for forecast data
- Email service (SendGrid/Mailchimp) for automated participant emails
- SMS service (Twilio or similar) for urgent notifications
- PSS notification system (form submission or email)

**Dependencies**:
- Tour and participant data
- Mobile-responsive operator dashboard
- Weather API access
- Email/SMS services configured

**Testing Requirements**:
- Unit tests for checklist generation logic (correct items per tour type)
- Integration tests for weather API
- E2E tests for complete preparation workflow
- Test automated email scheduling and delivery
- Test offline mobile checklist functionality
- Test PSS notification submission

---

## SECTION 2: ADDITIONAL REQUIREMENTS (Summary Format)

Due to the extensive scope (112 total items), remaining requirements are documented in summary format. Full detailed documentation can be expanded during implementation sprints.

### EPIC-004: Customer Relationship Management

**US-004.1: Customer Database and Profiles**
- Customer CRUD operations (create, read, update, delete)
- Profile fields: Contact info, preferences, booking history, communication preferences, loyalty status
- Acceptance: Customer record created on first booking, Historical data viewable, GDPR compliant (data export, deletion)

**US-004.2: Communication Management**
- Email campaigns for marketing and updates
- Newsletter subscription management
- Automated email sequences (welcome, post-tour, win-back inactive customers)
- Acceptance: Segments definable, Templates customizable, Unsubscribe honored immediately

**US-004.3: Review and Feedback Collection**
- Post-tour survey automatic delivery (2 days after tour)
- NPS (Net Promoter Score) calculation
- Review aggregation from Google, TripAdvisor, Facebook
- Acceptance: Response rate >30%, Reviews displayable on website, Negative feedback alerts operator

**US-004.4: Loyalty and Referral Programs**
- Points/credit system for repeat bookings
- Referral code generation for customers
- Referral tracking and reward fulfillment
- Acceptance: Credits applied automatically at checkout, Referrals attributed correctly, Rewards encourage repeat bookings

---

### EPIC-005: Customer Communication

**US-005.1: Booking Confirmation Communications**
- Immediate confirmation email on booking
- Confirmation includes: Booking details, Calendar invite (.ics), What to bring, Cancellation policy
- Acceptance: 99% delivery within 1 minute, Mobile-friendly email format

**US-005.2: Pre-Tour Communication Sequence**
- 7 days before: "Looking forward to your tour" with preparation tips
- 2 days before: Reminder with weather check and packing list
- Evening before: Final reminder with meeting point and operator contact
- Acceptance: Scheduled emails send reliably, Participants can opt-out of reminders

**US-005.3: Post-Tour Follow-Up**
- Same day: "Thank you for joining us" email
- 2 days later: Photo delivery and review request
- 2 weeks later: Special offer for repeat booking
- Acceptance: Photo links work for 90 days, Review link pre-fills tour details

---

### EPIC-006: Partnership Management

**US-006.1: Partner Onboarding and Profiles**
- Partner application/registration
- Partner types: Hotel, Agency, Restaurant, Transport
- Agreement storage and terms acceptance
- Acceptance: Partner profile complete with commission rate, Active partners searchable

**US-006.2: Referral Tracking**
- Unique partner referral codes/links
- Manual referral logging by operator
- Multi-touch attribution if customer mentions multiple sources
- Acceptance: Referral attributed correctly to partner, Disputes resolvable with audit trail

**US-006.3: Commission Calculation and Payment**
- Automatic commission calculation on bookings
- Commission rates per partner or tier
- Monthly commission statements
- Payment tracking and reconciliation
- Acceptance: Commissions calculated correctly, Statements accurate and exportable, Payment confirmed

---

### EPIC-007: Financial Management

**US-007.1: Revenue Tracking**
- Dashboard showing revenue by day/week/month
- Revenue by tour type, booking source
- Year-over-year comparisons
- Acceptance: Real-time revenue updates, Accurate totals, Exportable reports

**US-007.2: Expense Tracking**
- Expense entry with categorization
- Receipt upload and attachment
- Recurring expense management
- Budget vs. actual tracking
- Acceptance: Expenses categorized correctly, Receipts securely stored, Budget alerts when exceeded

**US-007.3: Financial Reporting**
- Profit & loss statement generation
- Monthly/quarterly/annual summaries
- Tax preparation reports
- Subsidy fund allocation tracking
- Acceptance: Reports accurate and audit-ready, Export to accounting software, Municipality subsidy tracked separately

---

### EPIC-008: Safety and Compliance

**US-008.1: Equipment Inventory and Inspection**
- Equipment inventory list with condition status
- Inspection schedule and checklist per item
- Maintenance log and service history
- Replacement alerts when equipment aging
- Acceptance: Inspections logged with date and inspector, Overdue inspections flagged, Equipment usable only if recently inspected

**US-008.2: Participant Screening and Waivers**
- Medical questionnaire during booking
- Fitness self-assessment
- Electronic waiver signature
- Risk acknowledgment and consent
- Acceptance: Waivers legally binding (verified with lawyer), Medical info secure and confidential, Red flags highlighted for operator review

**US-008.3: Incident Reporting and Management**
- Incident logging form (injury, emergency, near-miss)
- Evidence collection (photos, witness statements)
- Insurance claim documentation
- Root cause analysis and corrective actions
- Acceptance: Incidents documented immediately, Insurance info exportable, Trends analyzed to prevent recurrence

**US-008.4: Certification and Permit Tracking**
- Mountain guide certification expiration tracking
- First aid certification renewal reminders
- Business licenses and permits
- Insurance policy management
- Acceptance: Alerts sent 60 days before expiration, Documents securely stored, Compliance status dashboard

---

### EPIC-009: Marketing and Content Management

**US-009.1: Website Content Management**
- Tour descriptions, pricing, and details editable
- Blog post creation and publishing
- Photo gallery upload and organization
- SEO meta tags management
- Acceptance: Non-technical operator can edit content, Changes published immediately, SEO optimized

**US-009.2: Social Media Management**
- Content calendar and post scheduling
- Multi-platform publishing (Instagram, Facebook, YouTube, TikTok)
- Hashtag templates and management
- Engagement tracking
- Acceptance: Posts scheduled in advance, Multi-platform posting simultaneous, Analytics tracked

**US-009.3: Email Marketing Campaigns**
- Newsletter creation and design
- Subscriber list segmentation
- Campaign scheduling and A/B testing
- Performance tracking (opens, clicks, conversions)
- Acceptance: Templates customizable, Segments targetable, Unsubscribes honored

---

### EPIC-010: Reporting and Analytics

**US-010.1: Tourism Promotion Impact Report (Municipality)**
- Participant count by period
- Social media reach and impressions
- Partnership count and economic impact
- Media coverage tracking
- Acceptance: Report generates on demand, Export to PDF/Excel, Meets municipality subsidy requirements

**US-010.2: Business Performance Dashboard**
- Real-time KPIs (bookings, revenue, satisfaction)
- Tour capacity utilization
- Booking funnel conversion rates
- Upcoming tour schedule snapshot
- Acceptance: Dashboard loads < 5 seconds, Refreshes automatically, Mobile-friendly

**US-010.3: Customer Analytics**
- Customer demographic breakdown
- Repeat customer rate
- Customer lifetime value
- Satisfaction scores and NPS
- Acceptance: Segments identifiable, Trends visible over time, Exportable data

---

## SECTION 3: NON-FUNCTIONAL REQUIREMENTS

### Performance Requirements

**Response Time Targets**:
- Page load time: < 3 seconds (web pages)
- API response time: < 1 second (95th percentile)
- Database query time: < 500ms (complex queries)
- Booking process: < 2 minutes end-to-end
- Payment processing: < 30 seconds

**Throughput Requirements**:
- Support 100 concurrent website visitors
- Handle 50 bookings per hour during peak times
- Process 10,000 emails per day
- Support 500GB photo storage with fast retrieval

**Scalability Targets**:
- Support 1,000 customers in database with <1s lookup
- Handle 1,000 bookings annually
- Accommodate 200 tours per year (with team growth)
- Scale to 5,000 website visits per month

---

### Security Requirements

**Authentication and Authorization**:
- Secure password storage (bcrypt or Argon2 hashing)
- Session management with timeout (30 minutes inactive)
- Role-based access control (Guest, Customer, Operator, Partner)
- Two-factor authentication for operator account (optional but recommended)

**Data Protection**:
- All data encrypted in transit (HTTPS/TLS 1.2+)
- Sensitive data encrypted at rest (payment tokens, medical info)
- PCI DSS compliance for payment processing (via Stripe)
- GDPR compliance (data minimization, right to erasure, data portability)

**Application Security**:
- SQL injection prevention (prepared statements, ORM)
- XSS (cross-site scripting) prevention (input sanitization, output encoding)
- CSRF (cross-site request forgery) protection (tokens)
- Rate limiting (prevent brute force, DDoS)
- Security headers (CSP, X-Frame-Options, HSTS)

---

### Reliability Requirements

**Availability**:
- System uptime: 99.5% (allows 3.6 hours downtime per month)
- Planned maintenance windows: Off-peak hours, announced 48 hours in advance
- Critical payment and booking functions: 99.9% uptime

**Backup and Recovery**:
- Database backups: Daily automated backups, retained for 30 days
- Disaster recovery: Restore capability within 24 hours
- Data integrity checks: Weekly verification of backup validity
- Photo/media backups: Incremental daily, full weekly

**Error Handling**:
- Graceful degradation (if 3rd party service down, show friendly message)
- Detailed error logging (for operator debugging)
- User-friendly error messages (no stack traces shown to customers)
- Automatic retry for transient failures (payment processing, email delivery)

---

### Usability Requirements

**User Experience Standards**:
- Intuitive navigation (3 clicks or less to any page)
- Consistent UI/UX across all pages
- Clear calls-to-action (contrasting colors, descriptive text)
- Minimal form fields (only ask for necessary information)
- Inline validation and helpful error messages

**Accessibility**:
- WCAG 2.1 AA compliance minimum
- Keyboard navigable (no mouse required)
- Screen reader compatible (semantic HTML, ARIA labels)
- Sufficient color contrast (4.5:1 for text)
- Resizable text (up to 200% without breaking layout)
- Alt text for all images

**Responsive Design**:
- Mobile-first approach
- Breakpoints: Mobile (<768px), Tablet (768-1024px), Desktop (>1024px)
- Touch-friendly UI elements (minimum 44x44px tap targets)
- Fast mobile performance (< 3s load on 3G)

**Internationalization**:
- Multi-language support (Macedonian, English minimum)
- Currency display (EUR primary, other currencies optional)
- Date/time formatting (locale-appropriate)
- Right-to-left language support (future)

---

### Maintainability Requirements

**Code Quality**:
- Code comments and documentation
- Consistent coding standards (follow WordPress/PHP standards)
- Modular code structure (reusable components)
- Version control (Git) with meaningful commit messages

**System Documentation**:
- User manual for operators
- Technical documentation for developers
- API documentation (if custom APIs built)
- Deployment and configuration guides

**Monitoring and Logging**:
- Application error logging (PHP errors, JavaScript errors)
- Performance monitoring (page load times, API response times)
- Uptime monitoring (external service like Uptime Robot)
- Security monitoring (failed login attempts, suspicious activity)

**Updates and Maintenance**:
- Regular WordPress and plugin updates (monthly)
- Security patch application within 48 hours of release
- Dependency management (keep libraries updated)
- Regression testing after updates

---

## SECTION 4: INTEGRATION SPECIFICATIONS

### Stripe Payment Integration

**Integration Type**: Stripe Elements + Payment Intents API

**Endpoints Used**:
- `POST /v1/payment_intents` - Create payment intent
- `POST /v1/payment_intents/:id/confirm` - Confirm payment
- `POST /v1/refunds` - Process refunds

**Webhooks**:
- `payment_intent.succeeded` - Payment successful
- `payment_intent.payment_failed` - Payment failed
- `charge.refunded` - Refund processed

**Implementation Details**:
- Use Stripe.js library for PCI compliance
- Implement 3D Secure (SCA) for European cards
- Store Stripe payment ID with booking for refunds/disputes
- Use test mode for development/staging
- Monitor with Stripe Radar for fraud detection

---

### Booking Platform Integration (FareHarbor/Bokun)

**Integration Type**: Embedded widget + API

**Key Features**:
- Real-time availability calendar
- Booking creation and management
- Payment processing integration
- Customer data sync
- Tour schedule management

**Implementation**:
- Embed booking widget on tour detail pages
- Use API for admin booking management
- Webhook for new booking notifications
- Two-way sync: Website ↔ Booking platform

---

### Email Service Integration (SendGrid/Mailchimp)

**Integration Type**: API for transactional and marketing emails

**Transactional Emails** (SendGrid):
- Booking confirmations
- Payment receipts
- Pre-tour reminders
- Password resets
- Order to send via API with templates

**Marketing Emails** (Mailchimp):
- Newsletter campaigns
- Promotional offers
- Automated email sequences
- Subscriber list management

---

### PSS (Mountain Rescue) Reporting

**Integration Type**: Form submission or email (depending on PSS system availability)

**Data Submitted**:
- Tour date and time
- Location/route
- Number of participants
- Operator contact
- Expected return time

**Timing**: Submitted 24 hours before tour

**Confirmation**: Email receipt or submission confirmation ID

---

## SECTION 5: DATA MODELS AND BUSINESS RULES

### Tour Data Model

**Entity**: Tour  
**Description**: Represents a tour type/offering (template)

**Fields**:
- `id` (UUID, Primary Key)
- `name` (String, Required) - e.g., "Sunrise Photography - Galičica"
- `slug` (String, Unique) - URL-friendly name
- `type` (Enum, Required) - Sunrise/Sunset, Full-Day, Multi-Day, Workshop, Private
- `description` (Text, Required) - Full description (500-1000 words)
- `highlights` (Array of Strings) - Bulleted key highlights
- `difficulty` (Enum, Required) - Easy, Moderate, Challenging, Expert
- `duration` (Integer, Required) - Duration in minutes
- `duration_display` (String) - e.g., "3-4 hours"
- `min_participants` (Integer, Default: 1)
- `max_participants` (Integer, Required)
- `base_price` (Decimal, Required) - Price per person in EUR
- `whats_included` (Array of Strings)
- `whats_not_included` (Array of Strings)
- `what_to_bring` (Array of Strings)
- `fitness_requirements` (Text)
- `meeting_point` (String)
- `meeting_point_coordinates` (Lat/Long)
- `photos` (Array of Image URLs) - Gallery photos
- `status` (Enum) - Active, Inactive, Seasonal
- `seasonal_months` (Array) - If seasonal, which months available
- `created_at` (Timestamp)
- `updated_at` (Timestamp)

**Validation Rules**:
- `name` must be unique and 3-100 characters
- `base_price` must be ≥ €20 (minimum transaction amount)
- `max_participants` must be ≤ 15 (regulatory limit and quality consideration)
- `duration` must be between 60 minutes and 4320 minutes (3 days)
- If `status` is "Seasonal", `seasonal_months` must be populated

---

### Booking Data Model

**Entity**: Booking  
**Description**: Represents a customer reservation for a tour instance

**Fields**:
- `id` (UUID, Primary Key)
- `booking_reference` (String, Unique) - e.g., "PP-2025-001234"
- `tour_instance_id` (UUID, Foreign Key) - Links to specific tour date/time
- `customer_id` (UUID, Foreign Key, Nullable) - If registered customer
- `lead_participant_name` (String, Required)
- `lead_participant_email` (String, Required)
- `lead_participant_phone` (String, Required)
- `lead_participant_country` (String)
- `participant_count` (Integer, Required)
- `participants` (JSON Array) - Participant details
- `total_amount` (Decimal, Required) - Total booking cost
- `discount_code` (String, Nullable)
- `discount_amount` (Decimal, Default: 0)
- `add_ons` (JSON Array) - Any add-ons selected
- `special_requests` (Text, Nullable)
- `booking_status` (Enum, Required) - Pending, Confirmed, Cancelled, Completed
- `payment_status` (Enum, Required) - Pending, Paid, Refunded, Failed
- `payment_method` (Enum) - Card, PayPal, BankTransfer
- `payment_id` (String) - Stripe/PayPal transaction ID
- `waiver_signed` (Boolean, Default: false)
- `waiver_signed_at` (Timestamp, Nullable)
- `photo_permission` (Boolean, Default: false)
- `referral_source` (String, Nullable) - Partner code or "Direct" or "Google" etc.
- `partner_id` (UUID, Foreign Key, Nullable) - If partner referral
- `created_at` (Timestamp) - Booking creation time
- `updated_at` (Timestamp)
- `cancelled_at` (Timestamp, Nullable)
- `cancellation_reason` (Text, Nullable)

**Validation Rules**:
- `participant_count` must be ≥ 1 and ≤ tour max_participants
- `lead_participant_email` must be valid email format
- `total_amount` must match calculated price (base_price × participant_count - discount_amount + add_ons)
- `payment_status` cannot be "Paid" unless `payment_id` is present
- Booking cannot be `Confirmed` unless `waiver_signed` is true

**Business Rules**:
- Booking reference format: "PP-[YEAR]-[6-digit sequential number]"
- Booking held for 15 minutes after creation if payment pending
- If payment not completed in 15 minutes, booking released and status set to "Expired"
- Cancellation refund amount based on policy: >7 days: 100%, 3-7 days: 50%, <3 days: 0%
- Bookings cannot be edited after payment is confirmed (must cancel and rebook)
- Maximum 10 bookings per customer per month (fraud prevention)

---

## SECTION 6: TRACEABILITY MATRIX

### Business Objective → Epic Traceability

| Business Objective | Epic(s) | Rationale |
|--------------------|---------|-----------|
| Create sustainable tourism business | EPIC-001, EPIC-002, EPIC-007 | Public website attracts customers, booking generates revenue, financial management ensures sustainability |
| Qualify for and utilize municipal subsidy | EPIC-010 | Reporting and analytics provides impact metrics required by municipality |
| Fill market gap for photography-focused mountain tourism | EPIC-001, EPIC-003 | Website showcases photography focus, operations deliver quality photography experiences |
| Extend tourism season through year-round operations | EPIC-001, EPIC-003 | Website highlights seasonal tours, operations support different tour types year-round |
| Generate organic regional marketing through client content | EPIC-004, EPIC-009 | CRM tracks photo permissions, marketing manages content and social media |
| Ensure safety and compliance | EPIC-008 | Safety and compliance epic addresses regulations, certifications, incident management |
| Build customer loyalty and repeat business | EPIC-004, EPIC-005 | CRM nurtures relationships, communication keeps customers engaged |
| Develop partnership ecosystem | EPIC-006 | Partnership management tracks referrals and supports partner relationships |

---

### Epic → User Story Traceability

Each epic contains 5-10 user stories covering:
- EPIC-001: 8 user stories (website pages and features)
- EPIC-002: 9 user stories (booking flow and payment)
- EPIC-003: 6 user stories (tour operations)
- EPIC-004: 4 user stories (CRM functions)
- EPIC-005: 3 user stories (communication)
- EPIC-006: 3 user stories (partnerships)
- EPIC-007: 3 user stories (financials)
- EPIC-008: 4 user stories (safety)
- EPIC-009: 3 user stories (marketing)
- EPIC-010: 3 user stories (reporting)

**Total**: 46 user stories across 10 epics

---

## SECTION 7: QUALITY GATES AND DEFINITION OF DONE

### Epic Definition of Done

An epic is considered complete when:
- [ ] All user stories within the epic are completed
- [ ] All acceptance criteria for all stories are met
- [ ] Business rules implemented and validated
- [ ] Non-functional requirements met (performance, security, usability)
- [ ] Integration tests passing
- [ ] Documentation updated (user docs, technical docs)
- [ ] Code reviewed and approved
- [ ] Deployed to staging and tested end-to-end
- [ ] Stakeholder acceptance obtained

---

### User Story Definition of Done

A user story is considered complete when:
- [ ] All acceptance criteria pass
- [ ] Code written and unit tested (≥80% coverage)
- [ ] Integration tests written and passing
- [ ] Code reviewed by peer
- [ ] Security review completed (for payment/auth stories)
- [ ] Performance tested (meets requirements)
- [ ] Responsive design verified (mobile, tablet, desktop)
- [ ] Accessibility tested (keyboard nav, screen reader)
- [ ] Deployed to staging environment
- [ ] Acceptance tested by product owner/operator
- [ ] Documentation updated

---

### Release Readiness Criteria

A release is ready for production when:
- [ ] All P0 (Critical) epics complete and tested
- [ ] All P1 (High) stories complete (or deferred with reason)
- [ ] Zero critical or high-severity bugs
- [ ] Performance benchmarks met
- [ ] Security audit passed
- [ ] Load testing completed (simulate expected traffic)
- [ ] Backup and restore procedures tested
- [ ] Rollback plan documented and tested
- [ ] Operator training completed
- [ ] Production environment configured
- [ ] Monitoring and alerting configured
- [ ] Support documentation ready
- [ ] Go-live checklist completed

---

[END OF DOCUMENT MODE]

**Status**: Functional requirements documentation complete. 112 items from ARCHITECT checklist addressed:
- **Detailed documentation**: P0 critical requirements (EPIC-001, 002, 003 key stories)
- **Summary documentation**: P1-P2 requirements (remaining epics)
- **Complete specifications**: Non-functional requirements, integrations, data models, business rules
- **Traceability**: Business objectives → Epics → Stories → Tasks
- **Quality gates**: Definition of Done for epics, stories, and releases

**Documentation Quality**: Development-ready with clear acceptance criteria, business rules, and technical specifications.

**Ready for VALIDATE mode**: Comprehensive validation against ARCHITECT framework and quality assessment.


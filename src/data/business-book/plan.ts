/**
 * English for Work (working title): the INDEX of the business Student's Book, version 1.
 *
 * Built from what published beginner business-English courses actually teach, not from imagination.
 * Sources read (A1-A2 level, contents and CEFR / Global Scale of English alignment tables):
 *  - Business Partner A1 (Pearson, 2020): Welcome / Work / What? When? Where? / Problems and Solutions /
 *    Office Day to Day / An Office Move / Procedures / Managing Projects; skills lessons on meetings by
 *    email and phone, small talk at work, making suggestions, giving feedback.
 *  - Market Leader Elementary 3rd Ed. Extra (Pearson, 2016): 12 units plus a business-skills lesson after
 *    every three units: small talk, meetings, presentations, negotiations, interviews.
 *  - Business Plus Level 1 (Cambridge, Helliwell): Nice to meet you / In the office / On the phone /
 *    Buying and selling / Making an appointment / Out and about / Tell me about your company /
 *    Let's eat out / Work and play / Come again soon.
 *  - Business Vocabulary in Use, Elementary to Pre-intermediate (Cambridge, Mascull): Work, Business travel,
 *    Numbers, Careers, Time, Money, Products and services, Socializing, Telephoning, Business writing,
 *    Presentations, Meetings.
 *  - CEFR / GSE can-do statements for A1-A2 (Council of Europe; Pearson GSE Professional English).
 *
 * Topics that appear in at least two of these became units; the order follows the courses (people and
 * work first, then the tools of the job, then the big speaking situations). Language level: A0 -> A2.
 * Format follows the PIIRMI Student's Book (opener, vocabulary, useful expressions, conversation,
 * reading, "Make it yours"). No lesson content is written yet: this file is only the plan, for review.
 */

export interface BusinessUnitPlan {
  n: number
  part: 1 | 2 | 3 | 4 | 5
  titleEn: string
  titleAr: string
  /** The situation the unit prepares for, in one line. */
  situation: string
  /** Typical CEFR-style can-do goals for this topic at A1-A2. */
  can: string[]
  /** Where the topic appears in the sources above. */
  sources: string[]
}

export const PARTS = [
  'Start - البداية: me and my work',
  'Tools - أدوات العمل: numbers, time, phone, email',
  'Customers - الزبائن: serving, selling, solving',
  'Teamwork - فريق العمل: meetings, instructions, projects',
  'Big moments - لحظات كبيرة: socialising, interviews, presentations, negotiating',
] as const

export const BUSINESS_PLAN: BusinessUnitPlan[] = [
  // Part 1 - Start
  { n: 1, part: 1, titleEn: 'Welcome', titleAr: 'أهلاً وسهلاً', situation: 'Meeting someone for the first time at work.', can: ['greet and say goodbye', 'introduce myself and others', 'spell my name'], sources: ['Business Partner 1', 'Business Plus 1', 'Market Leader 1', 'Vocabulary in Use 42'] },
  { n: 2, part: 1, titleEn: 'My Job', titleAr: 'عملي', situation: 'Saying what I do, where and for whom.', can: ['name jobs and workplaces', 'say what I do and what my company does', 'ask others about their job'], sources: ['Business Partner 2', 'Market Leader 1', 'Vocabulary in Use 1-4'] },
  { n: 3, part: 1, titleEn: 'My Workplace', titleAr: 'مكان عملي', situation: 'Describing an office, shop or workshop and what is in it.', can: ['name places, departments and equipment', 'say where things are', 'use there is / there are'], sources: ['Business Plus 2', 'Vocabulary in Use 2, 11'] },
  { n: 4, part: 1, titleEn: 'A Day at Work', titleAr: 'يوم في العمل', situation: 'Talking about my daily routine and who does what.', can: ['describe a typical day', 'say how often I do things', 'talk about my duties'], sources: ['Business Plus 2', 'Market Leader 2', 'Vocabulary in Use 5, 19'] },
  { n: 5, part: 1, titleEn: 'People and Skills', titleAr: 'الناس والمهارات', situation: 'Talking about colleagues, the boss and what people are good at.', can: ['name team roles', 'say what someone can and cannot do', 'talk about skills and training'], sources: ['Market Leader 4', 'Vocabulary in Use 10, 13, 14'] },

  // Part 2 - Tools
  { n: 6, part: 2, titleEn: 'Numbers, Prices and Money', titleAr: 'الأرقام والأسعار والمال', situation: 'Saying and understanding numbers, prices and payments.', can: ['say numbers, years and amounts', 'ask and say prices', 'talk about paying and receiving money'], sources: ['Vocabulary in Use 8-9, 23-28', 'Market Leader 8', 'Business Plus 1'] },
  { n: 7, part: 2, titleEn: 'Time and Appointments', titleAr: 'الوقت والمواعيد', situation: 'Making, changing and cancelling an appointment.', can: ['tell the time and say days and dates', 'make and confirm an appointment', 'suggest another time politely'], sources: ['Business Plus 5', 'Business Partner 3', 'Vocabulary in Use 16-20'] },
  { n: 8, part: 2, titleEn: 'On the Phone', titleAr: 'على الهاتف', situation: 'Making and answering a work call.', can: ['start and end a call', 'spell names and say numbers', 'take and leave a message', 'ask someone to repeat'], sources: ['Business Plus 3', 'Vocabulary in Use 45-49', 'Business Partner skills lessons'] },
  { n: 9, part: 2, titleEn: 'Emails and Messages', titleAr: 'الرسائل والبريد', situation: 'Writing short, clear work emails and messages.', can: ['write a short email: ask, answer, thank', 'make a request politely', 'confirm a time or a place'], sources: ['Vocabulary in Use 50-53', 'Business Plus 2 (writing)', 'Business Partner skills lessons'] },

  // Part 3 - Customers
  { n: 10, part: 3, titleEn: 'Helping Customers', titleAr: 'خدمة الزبائن', situation: 'Welcoming a customer and finding out what they need.', can: ['greet customers', 'ask what they want', 'offer help and give directions'], sources: ['Business Plus 4, 6', 'Market Leader 5'] },
  { n: 11, part: 3, titleEn: 'Products and Services', titleAr: 'المنتجات والخدمات', situation: 'Describing what my business sells and does.', can: ['describe a product: size, colour, material, features', 'compare two products', 'say what a service includes'], sources: ['Vocabulary in Use 31-35', 'Business Plus 4, 6'] },
  { n: 12, part: 3, titleEn: 'Buying and Selling', titleAr: 'البيع والشراء', situation: 'Selling something and answering questions about price.', can: ['give prices and offers', 'answer a customer\'s questions', 'take an order', 'say how and when it will be delivered'], sources: ['Business Plus 4', 'Vocabulary in Use 24, 36-38'] },
  { n: 13, part: 3, titleEn: 'Problems and Solutions', titleAr: 'المشاكل والحلول', situation: 'A customer or colleague has a problem.', can: ['say what is wrong', 'apologise and offer a solution', 'ask for and give advice'], sources: ['Business Partner 4', 'Vocabulary in Use 40-41', 'Business Plus 6'] },

  // Part 4 - Teamwork
  { n: 14, part: 4, titleEn: 'Office Day to Day', titleAr: 'العمل اليومي', situation: 'Asking colleagues for help and making small plans.', can: ['ask for and offer help', 'make suggestions', 'talk about plans for tomorrow and next week'], sources: ['Business Partner 5', 'Business Plus 5', 'Market Leader 10'] },
  { n: 15, part: 4, titleEn: 'Instructions and Procedures', titleAr: 'التعليمات والإجراءات', situation: 'Explaining how something is done, step by step.', can: ['give simple instructions', 'say the order of steps', 'ask if someone understands'], sources: ['Business Partner 7', 'Vocabulary in Use 39'] },
  { n: 16, part: 4, titleEn: 'Meetings', titleAr: 'الاجتماعات', situation: 'Taking part in a short work meeting.', can: ['open and close a meeting', 'give an opinion', 'agree and disagree politely', 'ask for repetition'], sources: ['Vocabulary in Use 59-62', 'Market Leader skills lessons', 'Business Partner skills lessons'] },
  { n: 17, part: 4, titleEn: 'Projects and Deadlines', titleAr: 'المشاريع والمواعيد النهائية', situation: 'Reporting what is done and what is late.', can: ['say what was done and what is next', 'talk about deadlines', 'report a delay'], sources: ['Business Partner 8', 'Vocabulary in Use 21', 'Market Leader 6-7, 12'] },

  // Part 5 - Big moments
  { n: 18, part: 5, titleEn: 'Business Travel', titleAr: 'السفر للعمل', situation: 'Travelling for work: airport, hotel, taxi.', can: ['check in at an airport and a hotel', 'ask for and understand directions', 'solve small travel problems'], sources: ['Business Plus 6', 'Vocabulary in Use 6-7'] },
  { n: 19, part: 5, titleEn: 'Small Talk and Socialising', titleAr: 'الحديث الودّي والمناسبات', situation: 'Talking with a visitor, at lunch or at an event.', can: ['start and keep a conversation going', 'invite and accept or refuse', 'order in a restaurant', 'thank and say goodbye'], sources: ['Market Leader 1.1', 'Business Plus 8, 10', 'Vocabulary in Use 42-44', 'Business Partner (small talk at work)'] },
  { n: 20, part: 5, titleEn: 'Telling My Company\'s Story', titleAr: 'قصة شركتي', situation: 'Saying how a company started and what it does now.', can: ['talk about the past: when, where, who', 'describe a company\'s growth', 'use dates and numbers'], sources: ['Business Plus 7', 'Market Leader 6-7', 'Vocabulary in Use 29-30'] },
  { n: 21, part: 5, titleEn: 'Job Interview', titleAr: 'مقابلة العمل', situation: 'Answering simple interview questions.', can: ['talk about myself, my experience and my skills', 'answer common questions', 'ask the interviewer a question'], sources: ['Market Leader 4.1', 'Vocabulary in Use 12-14'] },
  { n: 22, part: 5, titleEn: 'Short Presentation', titleAr: 'عرض قصير', situation: 'Presenting myself, my product or my company in two minutes.', can: ['open and close a presentation', 'move from one point to the next', 'describe a simple chart or numbers', 'answer a question'], sources: ['Vocabulary in Use 54-58', 'Market Leader 2.2, 4.2'] },
  { n: 23, part: 5, titleEn: 'Negotiating Simply', titleAr: 'التفاوض البسيط', situation: 'Agreeing a price, a date or a deal.', can: ['make an offer and a counter-offer', 'say yes, no and maybe politely', 'confirm what was agreed'], sources: ['Market Leader 3.1', 'Vocabulary in Use 26'] },
]

/** Sections that repeat across units, as in the courses read (Business Plus: TOEIC practice; Market Leader: skills lessons). */
export const BOOK_FEATURES = [
  'Opener: a situation the student can picture',
  'Vocabulary with drawings',
  'Useful expressions (what to say)',
  'Conversation with audio',
  'Short reading or email',
  'Make it yours (the student\'s own job)',
  'Review and self-check after every 3-4 units',
] as const

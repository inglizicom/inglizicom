/**
 * Word packs for the student space's games section: everyday A1–A2 words a
 * learner can meet, practise and revise without waiting for course content.
 * (The course's own vocabulary stays in the database and is played by
 * components/VocabGames.) Each pack has twelve words; an English word appears
 * in one pack only, because it is the word's id in the revision box.
 */

export interface GameWord { en: string; ar: string; /** Its own drawing, when it is not in public/games (the LA KAART book's). */ pic?: string }

/** The word's drawing (public/games), made from the sheets in videos/trailer/character/words. */
export const wordPicture = (en: string) => `/games/${en.replace(/ /g, '-')}.webp`
export interface WordPack { id: string; en: string; ar: string; level: 'A1' | 'A2'; words: GameWord[] }

const pack = (id: string, en: string, ar: string, level: 'A1' | 'A2', list: string): WordPack => ({
  id, en, ar, level,
  words: list.split('|').map(pair => { const [w, a] = pair.split('='); return { en: w.trim(), ar: a.trim() } }),
})

export const WORD_PACKS: WordPack[] = [
  pack('food', 'Food and drink', 'الأكل والشرب', 'A1',
    'bread=خبز|milk=حليب|egg=بيضة|rice=أرز|chicken=دجاج|fish=سمك|apple=تفاحة|water=ماء|sugar=سكر|salt=ملح|vegetables=خضر|breakfast=فطور'),
  pack('home', 'At home', 'في البيت', 'A1',
    'kitchen=مطبخ|bedroom=غرفة النوم|bathroom=حمام|window=نافذة|door=باب|chair=كرسي|table=طاولة|bed=سرير|fridge=ثلاجة|key=مفتاح|stairs=درج|garden=حديقة'),
  pack('city', 'In the city', 'في المدينة', 'A1',
    'street=شارع|bank=بنك|pharmacy=صيدلية|market=سوق|school=مدرسة|bridge=جسر|corner=ركن|square=ساحة|library=مكتبة|bakery=مخبزة|police station=مركز الشرطة|traffic lights=إشارات المرور'),
  pack('daily', 'Everyday verbs', 'أفعال يومية', 'A1',
    'wake up=يستيقظ|wash=يغسل|cook=يطبخ|buy=يشتري|pay=يدفع|open=يفتح|close=يغلق|call=يتصل|wait=ينتظر|walk=يمشي|study=يدرس|sleep=ينام'),
  pack('travel', 'Travel', 'السفر', 'A2',
    'passport=جواز السفر|ticket=تذكرة|luggage=أمتعة|flight=رحلة جوية|gate=بوابة|delay=تأخير|booking=حجز|arrival=وصول|departure=مغادرة|platform=رصيف القطار|customs=الجمارك|map=خريطة'),
  pack('work', 'Work', 'العمل', 'A2',
    'job=وظيفة|boss=المدير|colleague=زميل في العمل|salary=راتب|meeting=اجتماع|interview=مقابلة|contract=عقد|deadline=آخر أجل|holiday=عطلة|experience=خبرة|customer=زبون|apply=يقدّم طلبا'),
  pack('health', 'Health', 'الصحة', 'A2',
    'headache=صداع|fever=حمى|cough=سعال|medicine=دواء|appointment=موعد|tooth=سن|stomach=معدة|back=ظهر|pain=ألم|rest=يرتاح|allergy=حساسية|prescription=وصفة طبية'),
  pack('feelings', 'Feelings', 'المشاعر', 'A2',
    'happy=سعيد|sad=حزين|tired=متعب|angry=غاضب|worried=قلق|excited=متحمس|bored=يشعر بالملل|proud=فخور|surprised=متفاجئ|nervous=متوتر|calm=هادئ|shy=خجول'),
]

export const ALL_GAME_WORDS: GameWord[] = WORD_PACKS.flatMap(p => p.words)

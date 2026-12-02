import type { LocaleContent, ClinicInfo, Doctor, Service, FaqItem, Article } from '../../types';
import { DOCTORS, SERVICES, FAQ_ITEMS } from '../clinicData';
import { ARTICLES } from '../articlesData';
import { mergeById } from './merge';

const clinic: ClinicInfo = {
  name: 'Pari Sima Cosmetic & Dermatology Clinic',
  shortName: 'Pari Sima Clinic',
  subTitle: 'Skin, Hair, Aesthetics & Specialized Dermatology',
  doctor1: 'Dr. Seyed Ali Hejrati',
  doctor1Specialty: 'Hair Transplant, Mesotherapy, PRP/PRF & Rejuvenation Specialist',
  doctor1Code: '83525',
  doctor2: 'Dr. Mohammad Javad Nakhaei',
  doctor2Specialty: 'Dermatology & Skin Disease Specialist',
  doctor2Code: '42171',
  address: 'Valiasr Street, above Vey Park, Zafaraniyeh Crossroad, Zafaraniyeh Physicians Building, 2nd Floor, Unit 8, Tehran, Iran',
  addressShort: 'Zafaraniyeh Crossroad, Zafaraniyeh Physicians Building, 2nd Floor, Unit 8, Tehran',
  phone1: '02122753592', phone1Display: '+98 21 22753592',
  phone2: '02122729078', phone2Display: '+98 21 22729078',
  mobile1: '09101646504', mobile1Display: '+98 910 164 6504',
  mobile2: '09223224310', mobile2Display: '+98 922 322 4310',
  workingHours: 'Saturday to Wednesday: 7:00 AM – 8:00 PM (closed Thursdays & Fridays)',
};

const doctorsOv: Record<string, Partial<Doctor>> = {
  'dr-hejrati': {
    name: 'Dr. Seyed Ali Hejrati', title: 'Hair Transplant, Mesotherapy, PRP/PRF & Rejuvenation Specialist',
    role: 'Skin, hair & natural hair restoration', medicalCode: 'Medical System Code: 83525',
    schedule: 'Saturday to Wednesday (7:00–20:00) – by appointment',
    bio: 'At Pari Sima Clinic, Dr. Seyed Ali Hejrati focuses on natural hair transplantation, hair-loss assessment, specialized PRP and PRF injections for skin and hair, root mesotherapy, dermal fillers, Botox, and non-surgical facial rejuvenation.',
    specialties: [
      'Natural hair transplant with a balanced, natural hairline design',
      'Specialized PRP (Platelet-Rich Plasma) and PRF (Platelet-Rich Fibrin) for skin and hair',
      'Specialized mesotherapy for hair strengthening and skin rejuvenation',
      'Facial rejuvenation, HIFU, and filler and Botox injections with certified products',
    ],
    featuredServices: ['Natural Hair Transplant', 'PRP (Platelet-Rich Plasma)', 'PRF (Platelet-Rich Fibrin)', 'Specialized Hair Mesotherapy', 'Botox & Dermal Fillers'],
  },
  'dr-nakhaei': {
    name: 'Dr. Mohammad Javad Nakhaei', title: 'Dermatology & Skin Disease Specialist',
    role: 'Skin, hair & laser specialist', medicalCode: 'Medical System Code: 42171',
    schedule: 'Saturday to Wednesday (7:00–20:00) – by appointment',
    bio: 'Dr. Mohammad Javad Nakhaei is a board-certified dermatologist who diagnoses and treats acne, eczema, melasma and pigmentation disorders, benign moles and warts, and acne scars using evidence-based clinical and laser methods.',
    specialties: [
      'Specialized diagnosis and management of melasma and facial dark spots',
      'Evidence-based diagnosis and treatment of acne and eczema',
      'Specialized removal of moles, warts and benign skin lesions',
      'Acne scar revision with combined protocols and medical dermatology lasers',
    ],
    featuredServices: ['Melasma & Pigmentation Treatment', 'Mole & Wart Removal', 'Acne & Eczema Treatment', 'Scar Revision & Skin Laser'],
  },
};

const servicesOv: Record<string, Partial<Service>> = {
  'acne-treatment': {
    title: 'Specialized Acne Treatment',
    categoryLabel: 'Dermatology & Skin Care',
    imageAlt: 'Specialized treatment of acne and active breakouts at Pari Sima Clinic Zafaraniyeh',
    seoTitle: 'Specialized Acne Treatment in Zafaraniyeh, Tehran | Pari Sima Clinic',
    metaDescription: 'Clinical evaluation and evidence-based treatment for inflammatory, cystic and comedonal acne with Dr. Mohammad Javad Nakhaei in Zafaraniyeh, Tehran.',
    shortDescription: 'Root-cause assessment and treatment of inflammatory, cystic and comedonal acne under a dermatologist’s care.',
    fullDescription: 'Acne treatment at Pari Sima Clinic begins with a clinical examination by Dr. Mohammad Javad Nakhaei to assess lesion type, severity, and hormonal or environmental triggers, creating an individualized plan to control breakouts and reduce scarring risk.',
    intro: 'Acne is an inflammatory condition of hair follicles and sebaceous glands seen in both teens and adults. Treating breakouts without matching the active protocol to your skin type can irritate the skin barrier or increase post-acne marks.',
    benefits: ['Controls active and inflamed breakouts with a structured plan', 'Regulates excess sebum and prevents clogged pores', 'Reduces the risk of lasting dark marks and scars'],
    candidates: ['Individuals with blackheads, whiteheads or recurring inflammatory breakouts', 'Adults experiencing jawline or chin acne', 'Patients prone to dark spots or depressed scars after breakouts'],
    needsMedicalEval: ['Pregnancy or planning pregnancy (due to restrictions on retinoids and certain oral medications)', 'Sudden, severe cystic acne or signs of hormonal imbalance', 'Known sensitivity to topical or oral acne medications'],
    steps: ['Detailed skin examination and medication/hormonal history review with Dr. Nakhaei', 'Gentle daily routine guidance paired with targeted prescription therapy', 'Follow-up monitoring to adjust care and prevent post-inflammatory marks'],
    limitations: ['Meaningful acne improvement requires steady treatment over several weeks rather than overnight clearing.', 'Individual skin response varies and maintenance care remains important.'],
    sideEffects: ['Mild, temporary dryness, redness or peeling during early weeks of topical therapy', 'Increased sun sensitivity with certain exfoliating prescriptions'],
    preCare: ['Bring a list of recent cleansers, creams and medications to your appointment.', 'Avoid squeezing or picking inflamed spots before evaluation.'],
    postCare: ['Use a gentle cleanser, non-comedogenic moisturizer and daily broad-spectrum sunscreen', 'Avoid combining harsh unsupervised exfoliants with prescribed actives'],
    costFactors: 'The treatment plan, follow-up schedule and costs of prescriptions or optional clinical care are determined after physician evaluation.',
    faqs: [
      { question: 'How long does acne treatment take to show results?', answer: 'Most standard dermatology protocols require 6 to 8 weeks for an initial response assessment, followed by maintenance care to limit recurrence.' },
      { question: 'Can facial cleansing or laser replace acne medication during active breakouts?', answer: 'No. In active inflammatory acne, medical therapy to control oil and inflammation is the foundation; clinical procedures may be added selectively at the right stage.' },
    ],
    duration: 'Specialist consultation & exam',
    sessions: 'Determined after physician evaluation',
    recoveryTime: 'No downtime',
  },
  'eczema-treatment': {
    title: 'Eczema & Skin Sensitivity Treatment',
    categoryLabel: 'Dermatology & Skin Care',
    imageAlt: 'Treatment of eczema, dry skin and contact dermatitis at Pari Sima Clinic',
    seoTitle: 'Eczema & Skin Sensitivity Treatment in Zafaraniyeh, Tehran | Pari Sima Clinic',
    metaDescription: 'Specialist diagnosis and control of eczema, atopic dermatitis and itchy skin under Dr. Mohammad Javad Nakhaei in Zafaraniyeh, Tehran.',
    shortDescription: 'Targeted control of inflammation, itch relief and skin-barrier repair for eczema and contact dermatitis.',
    fullDescription: 'Eczema and skin allergies must be carefully distinguished from look-alike conditions such as fungal infections or psoriasis. Dr. Mohammad Javad Nakhaei assesses triggers and barrier health to design a safe control plan.',
    intro: 'Atopic and contact dermatitis involve a weakened skin barrier, moisture loss and recurring inflammation. Consistent barrier care and targeted medical therapy help calm flare-ups and protect comfort.',
    benefits: ['Reduces redness, itching and skin inflammation', 'Supports repair and strength of the skin barrier', 'Provides a fragrance-free, non-irritating home routine'],
    candidates: ['Individuals with severe dryness, cracking, redness and recurrent itching', 'Patients with hand, facial or flexural eczema', 'People reacting to soaps, fragrances or workplace contact triggers'],
    needsMedicalEval: ['Lesions with pus, yellow crusts, warmth or fever (possible secondary infection)', 'Stubborn patches requiring differentiation from psoriasis or fungal infection'],
    steps: ['Thorough history of triggers, allergies and current skin products', 'Clinical skin examination to rule out infectious or similar conditions', 'Prescription of appropriate topical anti-inflammatory care and daily barrier hydration'],
    limitations: ['Eczema often runs a chronic, relapsing course; the realistic goal is controlling flares and symptoms rather than promising a universal permanent cure.'],
    sideEffects: ['Mild initial stinging on cracked skin when applying certain ointments', 'Risk of skin thinning if potent topical steroids are overused without supervision'],
    preCare: ['Avoid applying unlabeled mixed creams before consultation so the clinical appearance stays clear.'],
    postCare: ['Apply simple, fragrance-free moisturizers immediately after lukewarm washing', 'Take short lukewarm showers and avoid harsh scented soaps'],
    costFactors: 'Follow-up frequency and treatment costs are determined after an in-person skin assessment.',
    faqs: [
      { question: 'Is eczema contagious?', answer: 'No. Eczema is a non-contagious inflammatory condition and cannot spread through ordinary skin contact.' },
      { question: 'Can cosmetic lasers or peels be done during active eczema?', answer: 'No. Cosmetic lasers and chemical peels should be postponed until active skin inflammation is calm and cleared by your dermatologist.' },
    ],
    duration: 'Specialist consultation',
    sessions: 'Determined after physician evaluation',
    recoveryTime: 'No downtime',
  },
  'melasma-treatment': {
    title: 'Melasma & Pigmentation Treatment',
    categoryLabel: 'Dermatology & Skin Care',
    imageAlt: 'Specialized assessment and treatment for melasma and facial dark spots at Pari Sima Clinic',
    seoTitle: 'Melasma & Facial Pigmentation Treatment in Zafaraniyeh, Tehran | Pari Sima Clinic',
    metaDescription: 'Accurate diagnosis and safe treatment for melasma, sun spots and post-inflammatory dark marks by Dr. Mohammad Javad Nakhaei in Zafaraniyeh, Tehran.',
    shortDescription: 'Precise differentiation of melasma, sun damage and post-acne marks with a low-irritation brightening plan.',
    fullDescription: 'Brown facial patches may stem from melasma, sun exposure or post-inflammatory hyperpigmentation. Dr. Mohammad Javad Nakhaei identifies pigment type and depth to create an individualized regimen matched to your skin tone and recurrence risk.',
    intro: 'Treating melasma differs from treating depressed acne scars. Over-aggressive peels or high-energy lasers can irritate melanocytes and darken melasma; a dermatologist’s evaluation comes first.',
    benefits: ['Clinical distinction between melasma, freckles, sun spots and post-acne marks', 'Safe, layered regimen matched to skin phototype', 'Focus on minimizing rebound pigmentation'],
    candidates: ['Patients with symmetrical brown or grey-brown patches on cheeks, forehead or upper lip (melasma)', 'People with sun spots or lingering dark marks after breakouts', 'Those whose spots returned or worsened after unsupervised creams'],
    needsMedicalEval: ['Pregnancy or breastfeeding (retinoids and hydroquinone are avoided during this period)', 'New pigmented spots changing rapidly in size, colour or border shape (requiring dermoscopic evaluation)', 'Active inflammation, recent sunburn or uncontrolled eczema'],
    steps: ['Clinical assessment of pigment depth alongside hormonal, pregnancy and sun-exposure history', 'Establishing strict UV and visible-light protection (broad-spectrum and iron-oxide tinted sunscreen)', 'Prescribing evidence-based topical agents or gentle clinical procedures in selected cases'],
    limitations: ['Melasma tends to recur and no procedure guarantees 100% permanent removal in a single session.', 'Unprotected sun or heat exposure can trigger darkening again.'],
    sideEffects: ['Mild redness, dryness or tingling with active topicals or gentle peels', 'Risk of rebound darkening if overly aggressive energy treatments are used'],
    preCare: ['Avoid strong home peels or tanning for two weeks before your visit.', 'Share all brightening or compounded creams used in recent months.'],
    postCare: ['Apply and reapply broad-spectrum sunscreen daily (tinted iron-oxide formulas help block visible light in melasma)', 'Avoid unverified home mixtures, direct heat and picking at the skin'],
    costFactors: 'Whether topical care, gentle peels or targeted clinical sessions are appropriate—and their number, spacing and cost—is decided after in-person examination.',
    faqs: [
      { question: 'Is laser always the best option for melasma?', answer: 'No. While certain lasers help specific spots, heat from lasers can worsen melasma in many patients. Treatment choice depends on a dermatologist’s evaluation.' },
      { question: 'Why can dark patches return after stopping brightening creams?', answer: 'Melanocytes remain sensitive to UV light and heat, so continued sun protection and physician-guided maintenance are essential.' },
    ],
    duration: 'Assessment & treatment planning',
    sessions: 'Determined after physician evaluation',
    recoveryTime: 'Depends on selected method',
  },
  'scar-treatment': {
    title: 'Acne Scar & Mark Revision',
    categoryLabel: 'Dermatology & Skin Care',
    imageAlt: 'Acne scar treatment with subcision and laser by Dr. Nakhaei at Pari Sima Clinic',
    seoTitle: 'Acne Scar Treatment in Zafaraniyeh, Tehran | Pari Sima Clinic',
    metaDescription: 'Improvement of depressed acne scars and uneven skin texture using combined subcision, microneedling and medical laser under Dr. Mohammad Javad Nakhaei.',
    shortDescription: 'Targeted improvement of depressed acne scars and uneven texture using subcision, microneedling and laser.',
    fullDescription: 'Acne scars vary between ice-pick, boxcar and rolling types, each responding differently. Dr. Mohammad Javad Nakhaei evaluates scar depth and skin type to combine fibrous band release with collagen remodeling. Pigmentation and melasma are addressed separately on the dedicated melasma service page.',
    intro: 'True acne scars involve altered dermal collagen rather than surface colour alone. Controlling active breakouts comes before scar remodeling procedures.',
    benefits: ['Releases tethered scar bands beneath rolling or boxcar scars (subcision)', 'Stimulates gradual collagen remodeling for smoother texture', 'Safe combination protocols tailored to scar type'],
    candidates: ['Individuals with depressed acne scars or uneven skin texture after acne clears', 'Selected surgical or old traumatic scars following clinical assessment'],
    needsMedicalEval: ['Active inflamed acne in the target area (must be controlled first)', 'History of keloid scarring or recent oral isotretinoin therapy'],
    steps: ['Dermatologist classification of scar types and depths', 'Selection of appropriate techniques (subcision, fractional laser, microneedling or staged combination)', 'Scheduled follow-up across tissue remodeling intervals'],
    limitations: ['No procedure guarantees 100% erasure of deep scars; the clinical goal is meaningful, realistic texture smoothing.'],
    sideEffects: ['Temporary redness, mild swelling or bruising for several days (especially after subcision)'],
    preCare: ['Disclose medications, cold-sore history and any active breakouts beforehand'],
    postCare: ['Avoid direct sun exposure and follow prescribed soothing repair cream and sunscreen instructions', 'Do not pick at any fine surface crusting'],
    costFactors: 'Session counts, spacing between combined modalities and pricing are set after evaluating scar depth and surface area.',
    faqs: [
      { question: 'What is the difference between a depressed acne scar and a brown post-acne spot?', answer: 'Brown or red marks are flat colour changes addressed through pigmentation care, whereas depressed scars are structural collagen depressions requiring subcision, microneedling or laser.' },
    ],
    duration: '30 to 45 minutes',
    sessions: 'Determined after physician evaluation',
    recoveryTime: '2 to 5 days depending on method',
  },
  'mole-removal': {
    title: 'Mole Removal',
    categoryLabel: 'Dermatology & Skin Care',
    imageAlt: 'Specialized benign mole assessment and removal by Dr. Nakhaei in Zafaraniyeh',
    seoTitle: 'Mole Removal in Zafaraniyeh, Tehran | Pari Sima Clinic',
    metaDescription: 'Clinical mole examination and safe removal of facial and body moles with pathology option by Dr. Mohammad Javad Nakhaei in Zafaraniyeh.',
    shortDescription: 'Careful dermatoscopic check and removal of benign moles on the face and body with minimal scarring risk.',
    fullDescription: 'At Pari Sima Clinic, mole removal follows a specialist evaluation by Dr. Mohammad Javad Nakhaei to distinguish benign moles from lesions needing surgical excision and histopathology testing.',
    intro: 'Not every mole should be removed the same way. Pre-procedure evaluation protects diagnostic safety and reduces the chance of unwanted marks or regrowth.',
    benefits: ['Careful clinical screening of moles prior to removal', 'Technique chosen to preserve surrounding skin appearance', 'Option to send tissue for pathology analysis when indicated'],
    candidates: ['Patients with benign facial or body moles removed for cosmetic comfort or friction relief'],
    needsMedicalEval: ['Moles showing rapid changes in size, colour or border, asymmetry, itching or bleeding (require formal excision/pathology)', 'History of keloid scarring or bleeding disorders'],
    steps: ['Dermatologist evaluation of the lesion', 'Local anesthesia and removal via fine excision or appropriate dermatologic method', 'Wound-care instructions to support clean healing'],
    limitations: ['Deeper moles may leave a subtle flat mark or require fine sutured excision.'],
    sideEffects: ['Mild redness, tiny scabbing or temporary colour shift during healing'],
    preCare: ['Inform the doctor of blood thinners or keloid tendency before the visit'],
    postCare: ['Avoid picking scabs and apply healing ointment and sunscreen once closed'],
    costFactors: 'Cost depends on mole count, depth, need for sutures or pathology analysis, and is set during your consultation.',
    duration: '20 to 30 minutes',
    sessions: 'Usually 1 session',
    recoveryTime: '3 to 7 days',
  },
  'wart-removal': {
    title: 'Wart Removal',
    categoryLabel: 'Dermatology & Skin Care',
    imageAlt: 'Specialized diagnosis and removal of skin and plantar warts at Pari Sima Clinic',
    seoTitle: 'Wart Removal & Treatment in Zafaraniyeh, Tehran | Pari Sima Clinic',
    metaDescription: 'Accurate diagnosis and clinical treatment of common, facial and plantar warts under Dr. Mohammad Javad Nakhaei in Zafaraniyeh, Tehran.',
    shortDescription: 'Accurate diagnosis and safe removal of common, facial and plantar warts to prevent spreading.',
    fullDescription: 'Warts are caused by low-risk HPV strains and differ from corns or calluses. Following diagnostic confirmation, Dr. Mohammad Javad Nakhaei chooses the safest method (cryotherapy, electrosurgery or laser) to clear the lesion and limit spread.',
    benefits: ['Reliable distinction between warts, corns and similar lesions', 'Reduces viral spread to nearby skin or family members', 'Method matched to lesion location and thickness'],
    candidates: ['Patients with hand, facial or plantar (sole) warts', 'Lesions unresponsive to basic care or multiplying'],
    needsMedicalEval: ['Patients with diabetes, poor circulation or weakened immunity (especially plantar warts)', 'Resistant or atypical lesions'],
    steps: ['Clinical confirmation of lesion type', 'Targeted removal under local anesthesia when needed', 'Practical hygiene guidance to prevent reinfection in shared spaces'],
    limitations: ['Thick or plantar warts may require more than one session and can occasionally recur.'],
    sideEffects: ['Mild stinging, localized swelling or a small temporary blister'],
    preCare: ['Do not cut or scrape warts at home as this can spread the virus.'],
    postCare: ['Keep the treated spot clean and dry and follow dressing guidance'],
    costFactors: 'Session count and cost depend on wart type, size and number, determined at consultation.',
    duration: '15 to 30 minutes',
    sessions: 'Depends on number and type',
    recoveryTime: 'A few days',
  },
  'laser-treatment': {
    title: 'Specialized Skin Laser Treatment',
    categoryLabel: 'Dermatology & Skin Care',
    imageAlt: 'Medical skin laser and fractional resurfacing at Pari Sima Clinic Zafaraniyeh',
    seoTitle: 'Medical Skin Laser Treatment in Zafaraniyeh, Tehran | Pari Sima Clinic',
    metaDescription: 'Fractional and dermatological laser therapy for skin texture, enlarged pores and selected superficial lesions by Dr. Mohammad Javad Nakhaei in Zafaraniyeh.',
    shortDescription: 'Fractional skin renewal, texture and pore refinement, and selected lesion care with medical laser devices.',
    fullDescription: 'Different medical lasers operate at distinct wavelengths and depths and are not interchangeable. Before any session, Dr. Mohammad Javad Nakhaei assesses your skin tone, target concern and risk of post-inflammatory pigmentation.',
    benefits: ['Softens superficial texture irregularities and enlarged pore appearance', 'Stimulates targeted dermal collagen remodeling', 'Parameters calibrated to your skin tone and sensitivity'],
    candidates: ['Individuals with mild scars, dull texture, selected sun spots or enlarged pores'],
    needsMedicalEval: ['Recently tanned skin or ongoing unprotected sun exposure', 'Photosensitizing drugs, pregnancy or active skin infection'],
    steps: ['Evaluation to select laser type and energy settings', 'Skin cleansing and topical numbing when appropriate', 'Controlled laser delivery and post-care sun-protection plan'],
    limitations: ['Laser is not first-line for every pigment issue (especially unstable melasma) and can trigger temporary darkening in reactive skin.'],
    sideEffects: ['Redness, warmth, mild swelling and fine flaking for 3 to 5 days'],
    preCare: ['Avoid sun tanning and pause strong exfoliating actives beforehand as advised'],
    postCare: ['Use prescribed repair cream and daily sunscreen; never peel flaking skin'],
    costFactors: 'Laser modality, treatment area, session count and pricing are set after clinical examination.',
    duration: '30 to 45 minutes',
    sessions: 'Determined after physician evaluation',
    recoveryTime: '3 to 5 days',
  },
  'hair-transplant': {
    title: 'Natural Hair Transplant (Micro-FIT)',
    categoryLabel: 'Hair & Hair Restoration',
    imageAlt: 'Natural Micro-FIT hair transplant at Pari Sima Clinic Zafaraniyeh',
    seoTitle: 'Natural Hair Transplant in Zafaraniyeh, Tehran | Pari Sima Clinic',
    metaDescription: 'Donor assessment and natural Micro-FIT hair transplant with customized hairline design under Dr. Seyed Ali Hejrati (Code 83525) in Zafaraniyeh.',
    shortDescription: 'Fine micromotor follicle transfer, age-appropriate hairline design and local anesthesia without strip surgery.',
    fullDescription: 'Natural hair transplantation is overseen by Dr. Seyed Ali Hejrati with thorough evaluation of donor density, shedding pattern and natural growth angles using delicate Micro-FIT extraction tools.',
    intro: 'Successful hair transplantation depends on stable shedding, donor-area quality, careful graft handling and natural hairline planning—and is not the first step for every hair-loss cause.',
    benefits: ['Hairline designed for your facial structure and age', 'Performed under local anesthesia without linear strip scars or stitches', 'Respects natural hair direction and angle'],
    candidates: ['Patients with stabilized hereditary hair loss and sufficient donor follicle density'],
    needsMedicalEval: ['Active scalp inflammation, untreated anemia or thyroid disorders (evaluated first)', 'Young patients with rapidly progressing loss or very limited donor reserve'],
    steps: ['In-person consultation, donor evaluation and blood work if indicated', 'Hairline mapping and local scalp anesthesia', 'Precise graft extraction and angled implantation with aftercare coaching'],
    limitations: ['Transplantation redistributes existing donor follicles rather than creating new ones; full growth appears gradually over months.'],
    sideEffects: ['Mild forehead swelling, tiny temporary crusts, transient scalp numbness or temporary shock shedding'],
    preCare: ['Disclose blood-thinning medications and avoid nicotine or alcohol as instructed'],
    postCare: ['Gentle washing as demonstrated, elevated sleeping posture initially and temporary pause on heavy exercise'],
    costFactors: 'Candidacy, graft coverage area and total pricing are confirmed after in-person donor assessment by Dr. Hejrati.',
    faqs: [
      { question: 'Is a hair transplant painful?', answer: 'Local anesthesia keeps the procedure comfortable; most discomfort is limited to a brief sting during initial anesthetic placement.' },
      { question: 'Can hair still thin after a transplant?', answer: 'Transplanted donor hairs are more resilient, though surrounding non-transplanted hairs may still benefit from medical maintenance.' },
    ],
    duration: 'Single session (several hours based on coverage)',
    sessions: 'Determined after physician evaluation',
    recoveryTime: 'About 5 to 7 days initial recovery',
  },
  'hair-loss-treatment': {
    title: 'Hair Loss & Scalp Disorder Evaluation',
    categoryLabel: 'Hair & Hair Restoration',
    imageAlt: 'Hair loss evaluation and scalp examination at Pari Sima Clinic Zafaraniyeh',
    seoTitle: 'Hair Loss & Scalp Evaluation in Zafaraniyeh, Tehran | Pari Sima Clinic',
    metaDescription: 'Root-cause assessment of male and female hair shedding, scalp health checks and medical, mesotherapy, PRP or PRF planning at Pari Sima Clinic.',
    shortDescription: 'Diagnosing why hair is shedding in women and men before selecting medical therapy, mesotherapy, PRP, PRF or transplant.',
    fullDescription: 'Hair loss is not one single condition—it can arise from genetics, hormones, iron or vitamin gaps, telogen effluvium or scalp inflammation. At Pari Sima Clinic, we investigate the underlying driver before choosing medication, mesotherapy, PRP, PRF or transplantation.',
    intro: 'Effective hair management starts by separating temporary reactive shedding from patterned thinning and scalp diseases through clinical exam and targeted blood work when needed.',
    benefits: ['Prevents wasted time and expense on unsuitable treatments', 'Reviews iron, thyroid, nutritional and scalp factors together', 'Coordinated medical, PRP, PRF or mesotherapy pathways when indicated'],
    candidates: ['Women and men noticing gradual thinning, part widening or hairline recession', 'Patients experiencing sudden diffuse shedding after stress, childbirth, illness or weight loss', 'Individuals with itching, scaling or scalp inflammation'],
    needsMedicalEval: ['Patchy hair loss (alopecia areata), scarring, scalp pain or severe inflammation', 'Shedding paired with symptoms of thyroid or hormonal imbalance'],
    steps: ['Detailed history of onset, family pattern, medications and diet', 'Scalp and hair-shaft inspection (plus lab tests when indicated)', 'Tailored treatment pathway and scheduled follow-up'],
    limitations: ['Hair growth cycles move slowly, so evaluating genuine improvement usually takes several months of steady care.'],
    sideEffects: ['Mild temporary scalp sensitivity or irritation depending on the prescribed topical or injectable modality.'],
    preCare: ['Bring any recent lab results (CBC, ferritin, thyroid panel, vitamin D) to your visit.'],
    postCare: ['Follow the prescribed plan consistently and avoid abrupt unsupervised supplement changes.'],
    costFactors: 'Recommended treatment steps, session numbers and fees are finalized after your in-person assessment.',
    faqs: [
      { question: 'Can shampoos or mesotherapy fix every kind of hair loss?', answer: 'No. If shedding is driven by anemia, thyroid issues or scalp inflammation, supportive injections alone will remain limited until the primary cause is treated.' },
    ],
    duration: 'Consultation & scalp evaluation',
    sessions: 'Determined after physician evaluation',
    recoveryTime: 'No downtime',
  },
  'mesotherapy-hair': {
    title: 'Specialized Hair Mesotherapy',
    categoryLabel: 'Hair & Hair Restoration',
    imageAlt: 'Hair mesotherapy and scalp nourishment at Pari Sima Clinic Zafaraniyeh',
    seoTitle: 'Hair Mesotherapy in Zafaraniyeh, Tehran | Pari Sima Clinic',
    metaDescription: 'Clinical hair mesotherapy to nourish weakened follicles and support thinning hair under Dr. Seyed Ali Hejrati in Zafaraniyeh, Tehran.',
    shortDescription: 'Controlled superficial scalp injections of vitamins and active nutrients to support living hair follicles.',
    fullDescription: 'Hair mesotherapy is an outpatient supportive procedure delivering physician-selected micronutrients into the scalp’s dermal layer. Dr. Seyed Ali Hejrati determines suitability and whether to pair it with medical therapy, PRP or PRF.',
    benefits: ['Non-surgical outpatient procedure with minimal preparation', 'Targets thinning scalp zones directly', 'Complements medical hair-loss therapy or post-transplant maintenance'],
    candidates: ['Gradual shaft thinning or mild-to-moderate shedding where follicles remain alive'],
    needsMedicalEval: ['Pregnancy, breastfeeding, active scalp infection, drug allergy or bleeding disorders', 'Completely bald areas lacking living follicles (not a substitute for transplant)'],
    steps: ['Assessment of hair-loss cause and formulation selection', 'Scalp cleansing and fine superficial micro-injections', 'Scheduling intervals and response tracking'],
    limitations: ['Response varies individually and mesotherapy does not replace diagnosing and treating systemic hair-loss causes.'],
    sideEffects: ['Mild, temporary redness, tenderness or stinging at injection points'],
    preCare: ['Keep the scalp clean and disclose medications and allergies beforehand'],
    postCare: ['Delay scalp washing, heavy sweating and intense heat as advised by your doctor'],
    costFactors: 'Session count, spacing, formulation and fees are set after clinical assessment.',
    duration: 'About 30 minutes',
    sessions: 'Determined after physician evaluation',
    recoveryTime: 'No prolonged downtime',
  },
  'prp': {
    title: 'PRP (Platelet-Rich Plasma) for Hair & Skin',
    categoryLabel: 'Hair & Hair Restoration',
    imageAlt: 'Specialized PRP for hair and face under Dr. Seyed Ali Hejrati at Pari Sima Clinic',
    seoTitle: 'PRP for Hair & Face in Zafaraniyeh, Tehran | Dr. Seyed Ali Hejrati',
    metaDescription: 'Autologous PRP (Platelet-Rich Plasma) for thinning hair and facial skin quality under Dr. Seyed Ali Hejrati (Code 83525) at Pari Sima Clinic Zafaraniyeh.',
    shortDescription: 'Autologous platelet-rich plasma prepared from your own blood to support hair follicles and gentle skin renewal.',
    fullDescription: 'Platelet-Rich Plasma (PRP) is an autologous concentrate derived from a small sample of your own blood. At Pari Sima Clinic, Dr. Seyed Ali Hejrati directly oversees sterile centrifugation and targeted scalp or facial placement using certified kits.',
    intro: 'Because PRP comes from your own blood, reactions to foreign substances are minimized; however, clinical outcomes depend on follicle or skin baseline health, platelet quality and accurate diagnosis.',
    benefits: ['Fully autologous origin from your own blood', 'Dual clinical applications for hair support (Hair PRP) and facial texture/glow (Skin PRP)', 'Integrates smoothly alongside hair-transplant recovery or broader skin plans'],
    subApplications: [
      {
        id: 'prp-hair',
        title: 'Hair & Scalp PRP',
        summary: 'Supports weakened yet living hair follicles, nourishes the scalp environment and aids recovery after hair transplantation in selected patients.',
        points: ['Supports thinning hair in early-to-moderate hereditary shedding', 'Complements foundational hair-loss medical care', 'Aids scalp healing and graft support post-transplant when advised'],
      },
      {
        id: 'prp-skin',
        title: 'Skin & Facial PRP',
        summary: 'Delivers platelet growth factors into the dermis to gently encourage tissue renewal, brightness and smoother surface quality.',
        points: ['Improves overall skin dullness, texture and fine surface lines', 'Pairs with microneedling or superficial scar-revision protocols when appropriate', 'Natural look without artificial facial volumizing'],
      },
    ],
    candidates: ['Individuals with thinning hair where follicles are still present', 'Hair transplant patients advised supportive recovery sessions', 'Patients seeking gradual, non-volumizing skin-quality refreshment'],
    needsMedicalEval: ['Platelet disorders, severe anemia, clotting conditions or anticoagulant therapy', 'Active local or systemic infection, uncontrolled autoimmune disease, pregnancy or breastfeeding', 'Long-standing complete baldness lacking living follicles'],
    steps: ['Clinical consultation and medication review with Dr. Seyed Ali Hejrati', 'Sterile blood draw and centrifugation in standardized PRP kits', 'Separation of platelet-rich plasma and topical numbing of the target zone', 'Precise scalp or facial injection with post-care instructions'],
    advantages: ['No synthetic fillers added, reducing foreign-body sensitivity risk', 'Brief outpatient procedure with short recovery', 'Adaptable within comprehensive hair or skin regimens'],
    limitations: ['Results are not identical or guaranteed for everyone and depend on age, cause of loss and baseline platelets.', 'Not a replacement for primary hormonal/medical treatment or hair transplantation in bald areas.', 'Changes develop gradually rather than overnight.'],
    sideEffects: ['Mild redness, swelling, tenderness or pinpoint bruising for 1 to 3 days', 'Temporary feeling of scalp or facial fullness'],
    preCare: ['Stay well hydrated the day before and day of your visit', 'Inform the doctor of aspirin, anticoagulants, NSAIDs or supplements', 'Arrive with clean hair/scalp or makeup-free skin'],
    postCare: ['Pause washing, makeup and active topicals as directed', 'Avoid strenuous workouts, sauna, hot baths and direct sun for 24–48 hours', 'Do not massage or press firmly on treated sites'],
    costFactors: 'Session count, spacing, target zone (hair, face or both) and final fees are set solely after in-person evaluation by Dr. Seyed Ali Hejrati.',
    faqs: [
      { question: 'How does PRP differ from mesotherapy?', answer: 'Mesotherapy uses prepared cocktails of vitamins and peptides, whereas PRP uses concentrated platelets and growth factors from your own blood. Your doctor chooses one or a planned combination.' },
      { question: 'How many PRP sessions are needed?', answer: 'There is no fixed number for every patient; Dr. Hejrati tailors session count and spacing after examining your hair or skin.' },
      { question: 'Can PRP replace a hair transplant or dermal filler?', answer: 'No. PRP supports existing follicles and tissue renewal—it does not regrow hair in completely bald skin or add structural filler volume.' },
    ],
    duration: 'About 45 to 60 minutes',
    sessions: 'Determined after Dr. Hejrati’s assessment',
    recoveryTime: '1 to 2 days mild redness or tenderness',
  },
  'prf': {
    title: 'PRF (Platelet-Rich Fibrin) for Hair & Skin',
    categoryLabel: 'Hair & Hair Restoration',
    imageAlt: 'Specialized PRF for hair and face under Dr. Seyed Ali Hejrati at Pari Sima Clinic',
    seoTitle: 'PRF for Hair & Face in Zafaraniyeh, Tehran | Dr. Seyed Ali Hejrati',
    metaDescription: 'Anticoagulant-free autologous PRF (Platelet-Rich Fibrin) for hair and delicate facial skin under Dr. Seyed Ali Hejrati (Code 83525) at Pari Sima Clinic.',
    shortDescription: 'Anticoagulant-free autologous fibrin matrix prepared from your own blood for gradual growth-factor release in scalp and delicate skin.',
    fullDescription: 'Platelet-Rich Fibrin (PRF) is prepared from your own blood without chemical anticoagulants using gentler centrifugation speeds, forming a natural fibrin matrix that releases growth factors gradually. Dr. Seyed Ali Hejrati performs PRF at Pari Sima Clinic for selected scalp and facial indications.',
    intro: 'Both PRF and PRP are derived from your own blood and each holds specific clinical utility; choosing between them depends on your skin or hair concern and physician evaluation.',
    benefits: ['Prepared without added chemical anticoagulants inside a natural fibrin network', 'Gradual, sustained growth-factor release in target tissues', 'Tailored protocols for scalp (Hair PRF) and delicate facial areas (Skin PRF)'],
    subApplications: [
      {
        id: 'prf-hair',
        title: 'Hair & Scalp PRF',
        summary: 'Scalp PRF creates a natural fibrin matrix allowing slower release of growth factors around thinning hair follicles.',
        points: ['Supports weakened follicles in mild-to-moderate shedding and thinning', 'Anticoagulant-free autologous option within a comprehensive hair-loss plan', 'Coordinated with medical or supportive therapies per physician evaluation'],
      },
      {
        id: 'prf-skin',
        title: 'Skin & Facial PRF (Including Delicate Zones)',
        summary: 'Thanks to its natural fibrin structure, PRF is considered for facial skin quality and delicate regions such as the under-eye area.',
        points: ['Gradually supports skin texture, firmness and brightness', 'Reviewed for delicate areas when your physician prefers an additive-free autologous option', 'Encourages natural tissue repair without synthetic filler bulk'],
      },
    ],
    candidates: ['Patients seeking an additive-free, anticoagulant-free autologous option for hair or facial quality', 'Cases where slower growth-factor release suits the treatment zone'],
    needsMedicalEval: ['Platelet or clotting disorders, severe anemia or blood-thinning medications', 'Active infection at the treatment site, uncontrolled systemic illness, pregnancy or breastfeeding'],
    steps: ['Consultation and clinical comparison of PRF vs. PRP with Dr. Seyed Ali Hejrati', 'Sterile blood draw into anticoagulant-free tubes', 'Controlled low-speed centrifugation to preserve cells and fibrin structure', 'Immediate targeted injection within the standard window plus aftercare guidance'],
    advantages: ['Natural processing without chemical anticoagulants', 'Slower growth-factor release compared to standard liquid formulations in clinical literature', 'Outpatient procedure with high tissue compatibility'],
    limitations: ['Working time after centrifugation is narrow and requires precise clinical timing.', 'Results vary by individual and do not replace hair transplant in full baldness or dermal fillers for deep volume loss.'],
    sideEffects: ['Mild swelling, redness, tenderness or slight bruising for 1 to 3 days'],
    preCare: ['Hydrate well beforehand and disclose all medications (especially blood thinners)', 'Arrive with clean skin or scalp free of makeup'],
    postCare: ['Pause washing, makeup, vigorous exercise and high heat for 24–48 hours as advised', 'Avoid pressing or massaging treated sites'],
    costFactors: 'Session count, spacing, target zone and fees for PRF are finalized after in-person evaluation by Dr. Seyed Ali Hejrati.',
    faqs: [
      { question: 'What is the difference between PRF and PRP—and is PRF always better?', answer: 'PRF uses no anticoagulants and slower centrifugation to retain a natural fibrin matrix. Neither is universally superior; Dr. Hejrati selects the better fit after examination.' },
      { question: 'Are PRF results permanent?', answer: 'PRF supports natural cellular repair, but aging and hair-shedding biology continue over time, so maintenance depends on individual factors and follow-up.' },
    ],
    duration: 'About 45 to 60 minutes',
    sessions: 'Determined after Dr. Hejrati’s assessment',
    recoveryTime: '1 to 2 days mild swelling or redness',
  },
  'botox': {
    title: 'Specialized Botox Injections',
    categoryLabel: 'Aesthetics & Rejuvenation',
    imageAlt: 'Botox injections for forehead and eye lines at Pari Sima Clinic Zafaraniyeh',
    seoTitle: 'Specialized Botox Injections in Zafaraniyeh, Tehran | Pari Sima Clinic',
    metaDescription: 'Physician-performed Botox for frown, forehead and crow’s-feet lines under Dr. Seyed Ali Hejrati (Code 83525) at Pari Sima Clinic.',
    shortDescription: 'Softening dynamic frown, forehead and eye-area expression lines while keeping natural facial movement.',
    fullDescription: 'Botox temporarily relaxes overactive facial muscles responsible for dynamic lines on the forehead, glabella and crow’s feet. Dr. Seyed Ali Hejrati evaluates muscle strength and uses certified products calibrated for a natural result.',
    benefits: ['Softens dynamic frown, forehead and crow’s-feet lines', 'Helps prevent dynamic creases from etching deeper', 'Preserves natural expression without a frozen appearance'],
    candidates: ['Adults with expression lines during frowning, smiling or raising eyebrows'],
    needsMedicalEval: ['Pregnancy, breastfeeding, neuromuscular disorders, local infection or product hypersensitivity'],
    steps: ['Assessment of muscle activity, symmetry and medical history', 'Mapping injection points with cooling or numbing if needed', 'Fine-needle placement and clear aftercare instructions'],
    limitations: ['Effects are temporary and do not replace fillers or lifting surgery for deep static folds or laxity.'],
    sideEffects: ['Mild redness, small bruise or brief headache; rarely temporary brow/eyelid heaviness'],
    preCare: ['Disclose medications and avoid unnecessary blood thinners or alcohol as advised'],
    postCare: ['Avoid rubbing treated areas, intense heat or prolonged bending forward for several hours'],
    costFactors: 'Units required, target zones, product brand and pricing are determined during physician evaluation.',
    duration: '15 to 20 minutes',
    sessions: 'Determined after physician evaluation',
    recoveryTime: 'No downtime',
  },
  'filler': {
    title: 'Dermal Filler Injections',
    categoryLabel: 'Aesthetics & Rejuvenation',
    imageAlt: 'Lip filler and facial contouring with hyaluronic acid at Pari Sima Clinic',
    seoTitle: 'Hyaluronic Acid Dermal Fillers in Zafaraniyeh, Tehran | Pari Sima Clinic',
    metaDescription: 'Natural-proportion lip, cheek, nasolabial and jawline hyaluronic acid fillers performed by Dr. Seyed Ali Hejrati in Zafaraniyeh, Tehran.',
    shortDescription: 'Balanced volume, asymmetry refinement and contouring for lips, cheeks and jawline with certified hyaluronic acid.',
    fullDescription: 'Dermal filler placement is performed by Dr. Seyed Ali Hejrati with priority on facial harmony and vascular safety, using authorized hyaluronic acid gels matched to tissue depth.',
    benefits: ['Balanced, natural volume restoration for lips, cheeks and hollows', 'Refines nasolabial lines, chin and jawline proportions', 'Reversible adjustment option with hyaluronidase for hyaluronic gels'],
    candidates: ['Individuals with facial volume loss, static folds or seeking balanced lip and chin proportions'],
    needsMedicalEval: ['Pregnancy, breastfeeding, active cold sores, skin infection, severe allergies or bleeding/autoimmune conditions'],
    steps: ['Facial anatomy analysis and gel selection', 'Topical numbing and precise needle or cannula placement', 'Symmetry review and post-care guidance'],
    limitations: ['Results are temporary; overfilling conflicts with natural facial proportions.'],
    sideEffects: ['Swelling, mild bruising and tenderness for a few days; rare vascular events require urgent care'],
    preCare: ['Report any cold-sore history and blood-thinning medications beforehand'],
    postCare: ['Avoid pressure, random massage, very hot drinks, sauna and strenuous workouts initially'],
    costFactors: 'Gel choice, volume needed (in mL/cc) and fees are finalized after physician examination.',
    duration: '20 to 30 minutes',
    sessions: 'Determined after physician evaluation',
    recoveryTime: '1 to 3 days mild swelling',
  },
  'facial-rejuvenation': {
    title: 'Facial Rejuvenation & HIFU',
    categoryLabel: 'Aesthetics & Rejuvenation',
    imageAlt: 'HIFU facial lifting and non-surgical tightening at Pari Sima Clinic Zafaraniyeh',
    seoTitle: 'Facial Rejuvenation & HIFU Lifting in Zafaraniyeh, Tehran | Pari Sima Clinic',
    metaDescription: 'Non-surgical HIFU ultrasound lifting and skin firming for face and jawline under Dr. Seyed Ali Hejrati at Pari Sima Clinic Zafaraniyeh.',
    shortDescription: 'Deep ultrasound collagen stimulation to gently firm facial and under-chin contours without surgery.',
    fullDescription: 'HIFU focuses ultrasound energy into deeper skin and SMAS layers to stimulate natural collagen remodeling. It suits mild-to-moderate laxity and does not replace surgical lifting for severe skin excess.',
    benefits: ['Non-surgical with zero skin incisions', 'Gradual collagen stimulation in targeted layers', 'Quick return to daily routine'],
    candidates: ['People with mild-to-moderate laxity along the jawline, under-chin, cheeks or brows'],
    needsMedicalEval: ['Open wounds, skin infection, severe cystic acne, facial metal implants or pregnancy', 'Severe skin laxity better suited to surgical consultation'],
    steps: ['Evaluation of skin thickness and laxity', 'Gel application and cartridge depth calibration', 'Ultrasound pulses delivery and soothing aftercare'],
    limitations: ['Results build gradually over 2 to 3 months and are modest in severe sagging.'],
    sideEffects: ['Mild redness, warmth or temporary tingling/tightness'],
    preCare: ['Report recent dermal fillers or facial threads before treatment'],
    postCare: ['Use gentle moisturizer and daily sunscreen'],
    costFactors: 'Treatment zones, shot count and pricing are set after in-person physician evaluation.',
    duration: '45 to 60 minutes',
    sessions: 'Determined after physician evaluation',
    recoveryTime: 'No downtime',
  },
  'mesotherapy-face': {
    title: 'Facial Mesotherapy & Skin Rejuvenation',
    categoryLabel: 'Aesthetics & Rejuvenation',
    imageAlt: 'Facial mesotherapy for hydration and glow at Pari Sima Clinic Zafaraniyeh',
    seoTitle: 'Facial Mesotherapy & Skin Hydration in Zafaraniyeh, Tehran | Pari Sima Clinic',
    metaDescription: 'Facial mesotherapy to support hydration, radiance and superficial skin quality under Dr. Seyed Ali Hejrati at Pari Sima Clinic.',
    shortDescription: 'Micro-injections of vitamins, non-cross-linked hyaluronic acid and antioxidants for hydration and glow.',
    fullDescription: 'Facial mesotherapy delivers hydrating and revitalizing compounds into the superficial-to-mid dermis to support skin brightness and moisture without altering facial shape.',
    benefits: ['Supports hydration and radiance in dull or dehydrated skin', 'Outpatient procedure without artificial volumizing', 'Can complement skin care, PRP or PRF as advised'],
    candidates: ['Individuals with surface dryness, dullness or fatigued skin appearance'],
    needsMedicalEval: ['Pregnancy, breastfeeding, active facial infection or cold sores, drug allergy or severe inflammation'],
    steps: ['Skin assessment and formulation selection', 'Topical numbing and fine superficial micro-injections', 'Soothing care and sun-protection advice'],
    limitations: ['Does not replace dermal fillers for volume or surgery for heavy laxity; benefits require maintenance.'],
    sideEffects: ['Temporary redness, tiny bumps or minor pinpoint bruising'],
    preCare: ['Pause irritating exfoliants several days before your session'],
    postCare: ['Apply sunscreen consistently and pause makeup and sauna for 24 hours'],
    costFactors: 'Cocktail selection, session count and fees are determined after skin assessment.',
    duration: '30 to 40 minutes',
    sessions: 'Determined after physician evaluation',
    recoveryTime: 'Few hours to 2 days mild redness',
  },
  'medical-facial': {
    title: 'Medical Facial & Deep Skin Cleansing',
    categoryLabel: 'Aesthetics & Rejuvenation',
    imageAlt: 'Deep medical facial cleansing at Pari Sima Clinic Zafaraniyeh',
    seoTitle: 'Medical Facial & Deep Cleansing in Zafaraniyeh, Tehran | Pari Sima Clinic',
    metaDescription: 'Clinical medical facial, gentle pore cleansing, comedone extraction and hydration in a sterile setting at Pari Sima Clinic Zafaraniyeh.',
    shortDescription: 'Controlled pore cleansing, oil-balance support and hydration in a sterile clinical setting.',
    fullDescription: 'Medical facials at Pari Sima Clinic are tailored to your skin barrier condition (oily, dry, sensitive or comedonal), with medical evaluation performed first whenever severe acne or eczema is present.',
    benefits: ['Clears surface blackheads and refreshes dull skin', 'Gentle hydration tailored to skin type', 'Delivered in a sterile, supervised clinical setting'],
    candidates: ['People with dull skin, blackheads or seeking gentle periodic cleansing'],
    needsMedicalEval: ['Severe cystic/inflammatory acne, active eczema or skin infection'],
    steps: ['Skin-type check and selection of cleansing and hydrating steps', 'Gentle cleansing, controlled extraction and soothing mask', 'Daily skin-care and sunscreen recommendations'],
    limitations: ['Does not replace medical treatment for severe acne or laser revision for scars.'],
    sideEffects: ['Mild, brief redness for a few hours'],
    preCare: ['Pause strong exfoliating products a few days beforehand'],
    postCare: ['Use gentle moisturizer and daily sunscreen'],
    costFactors: 'Facial protocol, therapeutic serums and fees are set after skin evaluation.',
    duration: '45 to 60 minutes',
    sessions: 'Periodic per skin needs',
    recoveryTime: 'No downtime',
  },
};

const faqOv: Record<string, Partial<FaqItem>> = {
  'faq-1': { question: 'Do hair transplants, filler or Botox injections hurt?', answer: 'Standard local anesthesia is used across injectable and hair-transplant services so discomfort during the procedure stays minimal. Mild temporary stinging or tightness may occur briefly after numbing wears off.', category: 'Aesthetic Services' },
  'faq-2': { question: 'How long do Botox and filler last?', answer: 'Longevity varies between individuals based on metabolism, treated area, muscle strength and product choice. Periodic physician reassessment is advised to maintain results safely.', category: 'Injections' },
  'faq-3': { question: 'How long is the recovery after a hair transplant, and when can I return to work?', answer: 'Initial recovery typically takes the first several days after the procedure. Return-to-work timing depends on job physicality and physician guidance, while small scabs shed gradually over the first two weeks.', category: 'Hair Transplant' },
  'faq-4': { question: 'What is the most suitable approach for enlarged pores and acne scars?', answer: 'Choice of therapy depends on scar type, depth, skin tone and control of active breakouts. After an exam, a dermatologist may recommend combining subcision, fractional laser, microneedling or topical care.', category: 'Skin Treatment' },
  'faq-5': { question: 'How do I book an appointment at Pari Sima Clinic?', answer: 'You can submit an online request via our booking button, call the clinic directly or message us on WhatsApp. Our coordinator will confirm your consultation with the appropriate doctor.', category: 'Booking' },
  'faq-6': { question: 'Does Pari Sima Clinic offer both PRP and PRF, and who performs them?', answer: 'Yes. Both PRP and PRF for skin and hair are performed at Pari Sima Clinic under Dr. Seyed Ali Hejrati. Session count, intervals, pricing and selection between PRP and PRF are determined after an in-person assessment.', category: 'PRP & PRF' },
  'faq-7': { question: 'Is melasma treatment different from acne scar treatment?', answer: 'Yes. Melasma and hyperpigmentation are sensitive to heat and irritation and require a distinct approach compared with depressed scars; a dermatologist’s exam is essential before choosing creams, peels or lasers.', category: 'Skin Treatment' },
};

const articlesOv: Record<string, Partial<Article>> = {
  '1': { author: 'Dr. Seyed Ali Hejrati', title: 'Everything You Need to Know About Post-Hair Transplant Care', excerpt: 'Natural hair transplantation is one of the safest ways to restore lost hair. Learn the key steps of aftercare.', content: `Natural hair transplants today use advanced techniques with a short recovery period, but following aftercare instructions plays a major role in the final result.\n\n![Natural hair transplant and aftercare](/images/services/hair-transplant.webp)\n\n### Key aftercare tips\n1. **Sleeping position:** For the first few nights, keep your head elevated and sleep on your back to avoid pressure on the transplanted grafts.\n2. **Washing:** Wash only as instructed by your doctor, using a gentle medical shampoo.\n3. **Avoid strain:** Avoid heavy exercise, heavy sweating and bending over for at least two weeks.\n\nPari Sima Clinic supports you through every stage of your hair transplant with an experienced medical team.`, category: 'Hair Transplant', date: '25 Aug 2026', readTime: '4 min' },
  '3': { author: 'Dr. Mohammad Javad Nakhaei', title: 'Evidence-Based Methods to Improve Enlarged Pores on the Face', excerpt: 'Enlarged pores are a common concern, and they can be noticeably improved with modern medical treatments such as laser, microneedling and mesotherapy.', content: `Enlarged pores are usually caused by genetics, excess skin oil or loss of elasticity with age.\n\n![Medical facial and deep skin cleansing](/images/services/medical-facial.webp)\n\n![Facial mesotherapy and skin rejuvenation](/images/services/facial-mesotherapy.webp)\n\n### Clinical treatment options\n* **Microneedling and mesotherapy:** stimulate collagen and improve skin texture.\n* **Rejuvenation laser:** controlled resurfacing that helps refine pore appearance.\n* **Fractional radiofrequency:** stimulates deeper skin layers.\n\nThe Pari Sima team will recommend the most suitable treatment for your skin type after a specialist assessment.`, category: 'Skin Care', date: '6 Aug 2026', readTime: '3 min' },
  '5': { author: 'Dr. Seyed Ali Hejrati', title: 'HIFU Facial Lifting: Tightening Skin Without Surgery or Downtime', excerpt: 'HIFU stimulates deep collagen and lifts facial and neck skin in a single session using focused ultrasound waves.', content: `HIFU stands for High-Intensity Focused Ultrasound. This advanced technology reaches the deep layers of the skin and activates collagen production without damaging the surface.\n\n![HIFU facial lifting without surgery](/images/services/hifu.webp)\n\n### Key benefits of HIFU\n* Supports gradual collagen remodeling\n* No surgery and no downtime\n* Gentle tightening and jawline refinement`, category: 'Rejuvenation', date: '24 Jul 2026', readTime: '4 min' },
  '8': { author: 'Dr. Seyed Ali Hejrati', title: 'Who Is a Good Candidate for a Hair Transplant? A Patient Selection Guide', excerpt: 'Not everyone with hair loss is a candidate for transplantation. Learn the criteria and when medication should come first.', content: `Before deciding on a hair transplant, a specialist must carry out a careful assessment, because hair loss has many causes and not all types respond to transplantation in the same way.\n\n![Hair transplant consultation before surgery](/images/services/hair-transplant.webp)\n\n### Who is a good candidate?\n* People with hereditary hair loss in a male or female pattern that has progressed beyond what medication alone can manage.\n* People with healthy follicles and sufficient density in the donor area (the back and sides of the scalp).\n* People with realistic expectations who understand how permanent the result is.\n\n### Who should try other treatment first?\n* Hair loss caused by active scalp conditions such as alopecia areata or infections.\n* Hair loss linked to anemia, vitamin deficiency or thyroid disorders, which should be treated first.\n* Temporary shedding after childbirth or severe stress.\n\nIn these cases, mesotherapy and complementary treatments can help control shedding. Pari Sima Clinic will recommend the most suitable path after a specialist examination.`, category: 'Hair Transplant', date: '6 Nov 2026', readTime: '5 min' },
  '12': {
    title: 'Can Warts Spread at the Gym? A Guide to Preventing Plantar Warts',
    date: 'Nov 6, 2026',
    readTime: '5 min',
    excerpt: 'Yes, plantar warts can spread in locker rooms, showers and around pools, and through shared items. Wearing sandals, using personal equipment and caring for your skin can greatly reduce the risk.',
    keywords: 'plantar warts, gym warts, wart transmission, HPV, wart prevention, locker room, swimming pool, Zafaraniyeh dermatology',
    content: `
      Warts are caused by the human papillomavirus (HPV). Yes, warts can spread in gyms, especially plantar warts on the soles of the feet. However, transmission requires specific conditions, and good hygiene can significantly reduce the risk.

![Professional wart treatment and removal](/images/services/wart-removal.webp)

![Removal of moles and skin lesions](/images/services/mole-removal.webp)

      ### The virus and warm, damp environments
      The HPV types that cause plantar warts are not highly contagious, but the virus can survive for some time in warm, damp environments such as locker rooms, showers and the areas around pools.

      ### Main transmission routes at the gym
      Transmission usually happens through direct skin contact with a contaminated surface. In a gym, the following surfaces can carry the virus:
      * Locker room and shower floors
      * Shared exercise mats, such as yoga mats
      * Gym equipment

      If your skin, especially on the soles of your feet, has a scratch or cut, the virus can enter the body through it and cause a wart.

      ### Risk factors
      * **Walking barefoot:** the most common route of plantar wart transmission, particularly in locker rooms, showers and around pools.
      * **Sharing personal items:** towels, sandals or exercise mats used without proper protection.
      * **Damaged skin:** cuts, scratches or cracks in the skin provide an entry point for the virus.

      ### How to prevent warts
      1. Always wear sandals. Never walk barefoot in locker rooms, showers or around pools.
      2. Use your own items. Bring your own exercise mat, towel and sandals to the gym.
      3. Clean surfaces. Before and after using shared equipment and mats, wipe them down with a damp cloth or a disinfectant spray.
      4. Protect your skin. If you have a cut or scratch, cover it with a waterproof plaster before exercising.
      5. Keep your feet dry. After exercising, dry your feet thoroughly and wear clean socks.
      6. Avoid contact with other people's warts. Never touch a wart on someone else's skin.

      ### About HPV types
      Common skin warts, including plantar warts, are caused by low-risk HPV types. These are different from high-risk HPV types, which are spread sexually and can cause cancer, and the two should not be confused.

      ### In summary
      Wart transmission at the gym is possible, but by practicing good personal hygiene, wearing sandals and using your own equipment, you can greatly reduce your risk. If a wart is spreading or does not improve with home care, see a dermatologist for assessment and treatment.
    `,
    category: 'Dermatology',
    author: 'Dr. Mohammad Javad Nakhaei',
  },
  '13': {
    author: 'Dr. Seyed Ali Hejrati',
    title: 'Hair Loss in Women and Men: Causes, Diagnosis and Treatment Options',
    seoTitle: 'Hair Loss Causes and Treatment for Women and Men | Parisima Clinic Zafaraniyeh',
    excerpt: 'Hair loss has many causes, from genetics and hormones to illness and stress. Learn how normal shedding differs from abnormal loss, how it is diagnosed, and which treatments are evidence-based.',
    keywords: 'hair loss, causes of hair loss, alopecia, hair loss treatment women, hair loss treatment men, hair transplant Tehran, Parisima, Pari-Sima, Zafaraniyeh',
    category: 'Skin & Hair',
    imageAlt: 'Hair loss in women and men: causes, diagnosis and treatment',
    date: 'Nov 7, 2026',
    readTime: '7 min',
    content: `
Hair loss is a common concern for both women and men, and it can appear at any age. Finding a few hairs on the pillow or in the shower is not always a sign of disease: hair goes through growth and resting cycles, and some daily shedding is normal. However, when the parting widens gradually, the hairline recedes, a patch becomes visibly thinner, or overall volume drops noticeably, it is worth investigating the cause.

The key point is that hair loss is not a single diagnosis. Heredity, hormonal changes, illness, nutritional deficiencies, physical stress and even hairstyles can produce different patterns. For this reason, choosing a shampoo or supplement based only on advertising is rarely a good solution. Effective treatment starts once the cause has been identified.

### The normal hair growth cycle

![Hair follicle and hair growth cycle illustration](/images/articles/parisima-hair-loss-01.webp)

Each hair grows from a follicle in the scalp and goes through a growth phase, a transition phase and a resting phase. At the end of the cycle the old hair falls out so that a new one can grow. Seeing some hairs while combing or washing is therefore not alarming by itself. What matters is a change compared with your usual pattern. Photographing the top of your head in the same light and from the same angle each month can show gradual changes more clearly.

### The main causes of hair loss

Hereditary (androgenetic) hair loss is one of the most common causes of thinning. In this condition the follicles gradually shrink and the hairs become finer and shorter. In men it often shows as a receding hairline and thinning at the crown; in women it usually appears as a widening parting and reduced density at the centre of the scalp.

![Hair loss in women and men: causes](/images/articles/parisima-hair-loss-03.webp)

Temporary diffuse shedding can occur weeks to months after a severe fever or illness, surgery, childbirth, rapid weight loss, or significant physical or emotional stress. More hairs enter the resting phase in this situation. In many cases the hair improves gradually once the trigger is removed, but it must be distinguished from other types of loss.

Iron or other nutrient deficiencies, thyroid disorders, hormonal changes, some medications, inflammatory scalp conditions and infections can also play a role. Constant traction from very tight styles, extensions or heavy braids may cause traction hair loss.

### When should you see a doctor?

Sudden and severe shedding, hair falling out in patches, scalp pain or itching, significant scaling, redness, wounds, or loss of the follicle openings all need evaluation. If hair loss comes with extreme fatigue, weight change, irregular periods or signs of hormonal imbalance, your doctor may request further tests. Do not delay a visit in patchy hair loss or severe inflammation, because some forms can cause permanent damage if treated late.

### How is hair loss diagnosed?

Assessment begins with questions about when the loss started, how fast it is progressing, family history, recent illnesses, medications, diet and hormonal changes. The scalp, pattern of density and hair shafts are then examined. Dermoscopy can show follicle details and signs of miniaturisation more clearly. Blood tests are not the same for everyone; depending on the history, your doctor may check the blood count, iron stores or thyroid function.

![Examining the scalp and hair follicles in a specialist check](/images/articles/parisima-hair-loss-02.webp)

### Medical and specialised treatments

Treatment depends on the type of hair loss, age, sex, general health and pregnancy plans. If an underlying cause such as a thyroid disorder or a proven deficiency exists, treating that cause is the most important step. In some forms of hereditary hair loss, your doctor may consider topical minoxidil or other medications. Results are not immediate and usually take several months; continuing treatment must follow your doctor's instructions.

Drugs such as finasteride or hormonal treatments are not suitable for everyone and have specific limitations and side effects. Caution is essential during pregnancy or when pregnancy is possible. Methods such as injections for certain types of alopecia, PRP, low-level laser or hair transplantation may be discussed in selected cases. None of them is a universal treatment for every type of hair loss.

![Hair mesotherapy treatment at Parisima Clinic](/images/services/hair-mesotherapy.webp)

### Nutrition and daily care

A balanced diet with adequate protein and micronutrients supports healthy hair. However, taking supplements without a clear need is not a reliable solution. Iron, zinc or biotin make sense only when a specific deficiency or need is present, and excessive intake of some nutrients can be harmful. Wet hair is more fragile, so avoid brushing it vigorously, rubbing it roughly with a towel, using high heat, and wearing very tight styles.

### Frequently asked questions

### Is it normal to lose some hair every day?

Yes. A certain amount of daily shedding is part of the natural hair cycle. A clear change from your usual pattern, or visible thinning, needs evaluation.

### Does stress cause hair loss?

Intense physical or emotional stress can trigger widespread shedding in some people a few months later. However, not every type of hair loss should be attributed to stress.

### Does anti-hair-loss shampoo make hair thicker?

A shampoo may help scalp health and reduce breakage, but it is usually not the main treatment for hereditary hair loss or follicle disease.

### Conclusion

Hair loss has many causes, and successful treatment depends on an accurate diagnosis. Early assessment, avoiding unsupervised use of supplements and medications, gentle hair care and regular follow-up help you choose the right path. If thinning is increasing, or if it is accompanied by inflammation, pain or patchy loss, see a dermatologist for an examination.

**Medical note:** This article is for general information and does not replace an examination, diagnosis or prescription by a doctor.

### Reliable sources

- [American Academy of Dermatology: Hair loss diagnosis and treatment](https://www.aad.org/public/diseases/hair-loss/treatment/diagnosis-treat)
- [American Academy of Dermatology: Causes of hair loss](https://www.aad.org/public/diseases/hair-loss/causes/18-causes)
`,
  },
  '14': {
    author: 'Dr. Mohammad Javad Nakhaei',
    title: 'Adult Acne: Causes, Treatment and How to Prevent Scarring',
    seoTitle: 'Adult Acne Treatment: Causes and Proven Solutions | Parisima Clinic',
    excerpt: 'Adult acne is far from a teenage problem. Learn how hormones, skin care and treatments work together, which active ingredients are effective, and how to prevent dark marks and scars.',
    keywords: 'adult acne, acne treatment, causes of acne, acne scars, acne treatment Tehran, Parisima, Pari-Sima, Zafaraniyeh',
    category: 'Skin & Hair',
    imageAlt: 'Adult acne treatment and prevention of acne scars',
    date: 'Nov 7, 2026',
    readTime: '6 min',
    content: `
Many people believe acne only affects teenagers, but facial breakouts can continue into the twenties, thirties, forties and beyond, or appear for the first time in adulthood. Recurrent breakouts on the chin and jaw, painful deep lesions, blackheads and inflamed cheeks can affect self-confidence and quality of life as well as the appearance of the skin.

Acne is an inflammatory disease of the hair follicles and sebaceous glands. Blocked pores, increased oil production, the activity of normal skin bacteria and inflammation all contribute to it. Over-washing or drying the skin harshly is therefore not a definitive solution and can sometimes worsen irritation. Suitable treatment should match the type of lesion, the severity of the acne and the individual's situation.

### How acne develops

The sebaceous glands in the skin produce an oily substance called sebum. When dead skin cells and oil accumulate at the opening of a follicle, the pore becomes blocked and a blackhead or whitehead forms. If inflammation develops, red, pus-filled or deep painful lesions appear. Acne may be a combination of several types of lesion, and treating a blackhead is not the same as treating nodular or cystic acne.

### Why do adults get acne?

Hormonal fluctuations are one of the main factors in adult acne. In some women, breakouts change around the menstrual cycle, during pregnancy or in the years before menopause. Genetics, stress, certain medications and unsuitable cosmetic or skin care products may also play a role. Heavy, comedogenic products can block pores. The link between diet and acne is not the same for everyone, and cutting out food groups without a clear reason is not recommended.

![Examining follicles and pores in adult acne](/images/articles/parisima-adult-acne-01.webp)

### When might hormones be involved?

Deep, tender breakouts on the lower face, especially if they change with the menstrual cycle, can suggest a hormonal contribution. However, the location of a breakout alone is not a definitive diagnosis. If acne is accompanied by irregular periods, excess facial hair or hormone-pattern hair loss, a medical evaluation is more important. Your doctor will decide, based on your history and examination, whether hormonal testing is needed.

### A daily skin care routine for acne-prone skin

![Specialised skin care at a cosmetic clinic](/images/articles/parisima-adult-acne-02.webp)

In the morning, wash the face with a gentle cleanser, apply a light, non-comedogenic moisturiser and a broad-spectrum sunscreen with at least SPF 30. At night, gently remove make-up and sunscreen. There is no need to scrub the skin with a harsh scrub or a stiff brush. Introduce new products one at a time so that you can identify the cause if irritation occurs.

Using several strong acids, retinoids and anti-acne products at the same time can damage the skin barrier. If the skin becomes stinging, red or very flaky, review your routine with your doctor. Squeezing or picking spots also increases inflammation and the risk of dark marks or scars.

### Active ingredients that help treat acne

Benzoyl peroxide can reduce the bacteria linked to acne and reduce inflammation. Topical retinoids such as adapalene help unclog pores and are used for blackheads, whiteheads and some inflammatory spots. Azelaic acid may also help acne and post-inflammatory marks. The right active ingredient depends on skin type, the severity of the acne and whether you are pregnant or breastfeeding.

![Acne treatment with a dermatology clinic product](/images/services/acne-treatment.webp)

Retinoids should not be used without medical advice during pregnancy, and anyone who is pregnant or planning a pregnancy should consult a doctor before starting any anti-acne treatment. Use topical medicines as directed and avoid combining several active ingredients without a plan.

### When are oral medicines needed?

For moderate to severe acne, deep or widespread lesions, or acne that does not respond to topical treatment, your doctor may consider oral medicines. Some antibiotics are prescribed for a limited period together with topical treatment. In some women, hormonal medicines may be an option, but they are not suitable for everyone and require a review of the medical history.

Isotretinoin is used for some severe or resistant forms of acne. It is a specialised medicine with serious side effects and monitoring requirements. It is extremely dangerous in pregnancy, and it must only be taken on prescription under close specialist supervision.

### Preventing dark marks and scars

![Educational image of skin tissue and acne scarring](/images/articles/parisima-adult-acne-03.webp)

After inflammation settles, red or brown marks may remain. This discolouration is not always a permanent scar and often fades gradually. A true scar usually appears as a depression or raised area in the skin. Squeezing spots, picking scabs and delaying treatment of severe acne all increase the risk of scarring.

Scar treatment depends on the type of scar. Your doctor may consider options such as microneedling, lasers, subcision or peeling in suitable cases. Active acne usually needs to be controlled first, because some invasive procedures on inflamed skin can make the problem worse.

### Common mistakes

Washing the face repeatedly, using alcohol or harsh substances, toothpaste, lemon juice and rough scrubs can irritate the skin. Acne is not caused by "dirty skin", and extreme cleansing does not cure it. Treatments usually need several weeks of consistent use before their effect can be judged; constantly changing products over short periods makes results hard to interpret.

### Frequently asked questions

### Can adult acne be treated?

For many people acne can be controlled well. Choosing the right treatment and maintenance care to prevent recurrence matters.

### Does sunscreen cause acne?

Not all sunscreens do. Choosing a light, non-comedogenic product can reduce the chance of blocked pores.

### When should I see a specialist?

If breakouts are painful, deep, resistant or leaving scars, it is better to be assessed early.

### Conclusion

Adult acne is common and manageable, but treating it is not limited to drying out spots. Identifying the type of acne, choosing suitable active ingredients, protecting the skin from the sun and treating deep lesions early help reduce the risk of dark marks and scars.

**Medical note:** This article is for general information and does not replace an examination or a prescription from a doctor.

### Reliable sources

- [American Academy of Dermatology: Adult acne](https://www.aad.org/public/diseases/acne/really-acne/adult-acne)
- [American Academy of Dermatology: Acne diagnosis and treatment](https://www.aad.org/public/diseases/acne/derm-treat/treat/)
`,
  },
  '15': {
    author: 'Dr. Mohammad Javad Nakhaei',
    title: 'Melasma and Facial Dark Spots: Causes, Treatment and Preventing Recurrence',
    seoTitle: 'Melasma and Facial Dark Spot Treatment: Causes and Solutions | Parisima Clinic',
    excerpt: 'Brown spots on the face may be melasma, sun damage or post-inflammatory pigmentation. Learn how they differ, which topical treatments and sun protection help, and why sunscreen is essential.',
    keywords: 'melasma, facial dark spots, melasma treatment, brown spots on face, skin pigmentation, laser for melasma Tehran, Parisima, Pari-Sima, Zafaraniyeh',
    category: 'Skin & Hair',
    imageAlt: 'Melasma and facial dark spot treatment',
    date: 'Nov 7, 2026',
    readTime: '6 min',
    content: `
Brown spots on the cheeks, forehead, nose or upper lip are a common cosmetic concern. They can appear after sun exposure, after inflammation from acne, or with hormonal changes. One of the recognised causes of facial pigmentation is melasma: a condition that usually appears as brown or greyish-brown patches, often in a fairly symmetrical pattern.

An important point is that not every facial spot is melasma. Sun spots, dark marks after inflammation and some other lesions can look similar, but their treatment is not the same. An accurate diagnosis before using bleaching creams or laser treatments is important, because an inappropriate treatment can irritate the skin and make the pigmentation worse.

### What is melasma?

Melasma is a pigmentation disorder in which the cells that produce skin colour, the melanocytes, become more active and create darker areas. The patches are mostly seen on the face and may appear on both sides of the cheeks, the forehead, the bridge of the nose or the upper lip. The darkness sometimes becomes more pronounced in sunny seasons. Melasma is usually not dangerous, but it can be chronic and recurrent.

![Brown patches and pigmentation of facial skin](/images/articles/parisima-melasma-01.webp)

### The main causes of spots and melasma

Sunlight is one of the most important triggers of melasma. Ultraviolet rays can increase pigment production and make the spots darker. Visible light may also contribute to pigmentation in some people, especially those with darker skin. Pregnancy and certain hormonal medicines can create or worsen melasma in some individuals. Family history and genetic factors may also play a part.

![Brown spots on the cheek](/images/articles/parisima-melasma-02.webp)

### How melasma differs from post-acne marks and sun spots

Post-inflammatory pigmentation usually appears where a pimple, wound or earlier irritation was. It can be brown, grey or red. Sun spots often appear as separate spots on areas exposed to light. Melasma tends to form broad, fairly symmetrical patches, but a definite diagnosis cannot be made from a photo or a description alone.

![Dark facial spots and different types of pigmentation](/images/articles/parisima-melasma-03.webp)

If a new spot changes size or colour quickly, has an irregular border, has more than one colour or bleeds, it should be examined and should not simply be assumed to be a cosmetic spot.

### How is melasma diagnosed?

A dermatologist will ask about when the spots started, family history, pregnancy, current medicines, skin care products and sun exposure. The location, pattern and colour of the lesions are then examined. In some cases a dermoscope helps assess the pigment pattern. Other causes of darkening sometimes need to be ruled out, which is why starting strong bleaching creams without a diagnosis is not recommended.

### Sunscreen: the foundation of controlling facial spots

Daily sun protection is the core of any melasma plan. Choose a broad-spectrum sunscreen with at least SPF 30 and apply enough of it to all exposed areas. Reapplication matters outdoors, after swimming or sweating. A wide-brimmed hat, shade and avoiding direct sun during the strongest hours also help.

For people with melasma, a tinted sunscreen containing iron oxides may give extra protection against part of the visible light spectrum. The product should suit your skin type and be comfortable to use. Irregular use of sunscreen can limit the results of other treatments.

### Topical bleaching and pigment-lightening ingredients

Depending on the type of spot, your doctor may prescribe ingredients such as azelaic acid, vitamin C, retinoids or prescription lightening agents. Hydroquinone is used in some treatment plans but should be used under medical supervision and for a defined period. The right combination and concentration depend on the condition of the skin and any history of irritation.

![Scar and dark mark treatment at a skin clinic](/images/services/scar-treatment.webp)

During pregnancy or breastfeeding, topical treatment must be chosen carefully. Some ingredients, such as retinoids and hydroquinone, are not suitable in pregnancy. Do not use home-made creams or unlabelled products whose ingredients are unknown.

### Are peels and lasers suitable for melasma?

Chemical peels and some light or laser devices may help improve the appearance of spots in selected cases, but they are not first-line treatment for everyone. In some skin types melasma can become darker after irritation or inflammation, so the choice of device, the energy level and the experience of the practitioner matter greatly.

Before any clinical procedure, the type of spot, skin colour, history of post-inflammatory pigmentation, current medicines and the likelihood of recurrence should be assessed. Be realistic about claims of complete removal in a single session. Sometimes topical treatment and careful sun protection remain the foundation of the plan.

### Maintenance routine and why spots return

A simple, tolerable routine is usually better than using several strong products at once. A gentle cleanser, a suitable moisturiser and regular sunscreen form the basis of care. Avoid harsh scrubs, frequent exfoliation and picking at spots, because skin inflammation can intensify post-inflammatory darkening.

Melasma may return after it has improved, especially if sun exposure continues. For this reason treatment is not limited to a course of cream; maintenance care matters. Once the spots are under control, your doctor may suggest a simpler plan to keep the result.

### Common mistakes in treating spots

Using strong combination creams without supervision, long-term unsupervised use of hydroquinone, frequent peeling and inappropriate laser treatment are important mistakes. Lemon juice, baking soda and other acidic home remedies can also irritate the skin and cause more spots. Pigment improvement is usually gradual and takes several weeks or months.

### Frequently asked questions

### Is melasma dangerous?

Melasma is usually a harmless pigmentation problem, but any new or changing spot should be examined if warning signs are present.

### Can melasma be completely cured?

For many people spots can be lightened and controlled, but recurrence is possible. Continuous sun protection is an important part of keeping the result.

### Is laser the best treatment for spots?

No. The choice of method depends on the type of spot, skin colour and the likelihood of inflammation. In some cases a laser can make melasma worse.

### Conclusion

Facial spots have many causes, and melasma is only one of them. Accurate diagnosis, regular sun protection, suitable topical treatment and caution with clinical procedures are the basis of safe management. If facial pigmentation persists or does not improve with usual treatments, see a dermatologist for an assessment.

**Medical note:** This article is for general information and does not replace an examination or a prescription from a doctor.

### Reliable sources

- [American Academy of Dermatology: Melasma self-care](https://www.aad.org/public/diseases/a-z/melasma-self-care)
- [British Association of Dermatologists: Melasma](https://www.bad.org.uk/pils/melasma)
- [DermNet: Melasma](https://dermnetnz.org/topics/melasma)
`,
  },
  '16': {
    author: 'Dr. Mohammad Javad Nakhaei',
    title: 'Eczema and Very Dry Sensitive Skin: Symptoms, Causes and How to Control It',
    seoTitle: 'Eczema Symptoms, Causes and Treatment for Dry Sensitive Skin | Parisima Clinic',
    excerpt: 'Dryness, itching and redness can be more than a passing reaction. Learn how eczema (atopic dermatitis) damages the skin barrier, which triggers to avoid, and how daily care and medical treatment control flare-ups.',
    keywords: 'eczema, atopic dermatitis, dry skin, itchy skin, eczema treatment, sensitive skin, dermatitis Tehran, Parisima, Pari-Sima, Zafaraniyeh',
    category: 'Skin & Hair',
    imageAlt: 'Eczema and dry sensitive skin care',
    date: 'Nov 7, 2026',
    readTime: '6 min',
    content: `
Dryness, itching and redness can sometimes be more than a temporary reaction to cold weather or an unsuitable cleanser. Eczema, especially atopic dermatitis, can cause periods of inflammation and itching in which the skin becomes dry, sensitive and prone to cracking. It may affect the face, hands, the creases of the elbows and knees, or other parts of the body, and it can start at any age.

Eczema is not contagious and does not spread through ordinary contact. It usually has several contributing factors and is linked to a disturbed skin barrier, a sensitive immune response and environmental triggers. The goals of treatment are to control inflammation and itching, repair the skin barrier and reduce the frequency of flare-ups. An accurate diagnosis and a suitable care plan can improve quality of life considerably.

### What is eczema and why does it dry out the skin?

In healthy skin, the surface barrier helps retain moisture and keeps irritants from penetrating deeper layers. In eczema this barrier may function less well, so more water escapes from the skin and it becomes more vulnerable to irritating substances. Inflammation also intensifies itching and redness. Scratching then damages the barrier again, and this cycle can make the lesions chronic.

### Common symptoms of eczema

Dryness, itching, redness, scaling, cracks and, sometimes, thickening of the skin are the common signs. In some people the lesions appear as dry, itchy patches, and during severe phases there may be oozing or crusting. The appearance of eczema varies with age, the area affected and skin colour; on darker skin the inflammation may look brown, purple or grey.

![Dry, cracked and itchy skin in eczema](/images/articles/parisima-eczema-02.webp)

If a lesion is painful, hot, pus-filled or accompanied by fever, an infection is possible and it needs prompt assessment. Severe night-time itching can also disturb sleep and quality of life, and it should be discussed with a doctor.

### What makes eczema worse?

Triggers differ from person to person. Harsh soaps, fragranced detergents, perfumes, some skin care products, rough fabrics, sweating, heat, cold dry air and stress can make symptoms flare in some people. Frequent contact with water and cleaning agents can also worsen hand eczema.

![Dry sensitive skin with cracks and irritation](/images/articles/parisima-eczema-01.webp)

Not every trigger affects everyone, so broad elimination of foods or products without a clear reason is not recommended. It helps to note when symptoms occur, new products you use and weather conditions, so you can identify your own pattern. If contact sensitivity is suspected, your doctor may consider patch testing.

### How is eczema diagnosed?

Simple dryness usually improves with a moisturiser and less contact with detergents, but eczema tends to cause repeated inflammation and itching. Conditions such as psoriasis, fungal skin infections and contact dermatitis can look similar. A dermatologist will ask about your personal and family history of allergy, asthma or hay fever, when symptoms started and what makes them worse, and will examine your skin. In some cases tests or a skin sample are needed to rule out similar conditions.

### Moisturiser: the foundation of care

Regular use of a simple, fragrance-free moisturiser helps keep the skin hydrated. Thick creams and ointments are usually more suitable for very dry skin than light lotions. It is best to apply the moisturiser after washing, while the skin is still slightly damp. This should continue regularly, even on days when symptoms are milder.

![Dry sensitive skin that needs regular care](/images/articles/parisima-eczema-03.webp)

If a product causes persistent stinging or worsens inflammation, stop using it and choose a more suitable option with your doctor's guidance. Fragrance and many ingredients in some products can be problematic for sensitive skin.

### Correct bathing and cleansing

A short bath in lukewarm water is usually better than a long shower in hot water. Use a gentle, fragrance-free cleanser and apply soap only where needed. After bathing, pat the skin dry gently with a soft towel and avoid vigorous rubbing. When working with cleaning products, suitable gloves can reduce direct contact; if the gloves cause sweating and irritation, the type and duration of use should be reviewed.

### Medical treatment for eczema

When skin care alone is not enough, your doctor may prescribe anti-inflammatory topical medicines. Topical corticosteroids are used with a strength and duration suited to the site and severity of the lesion. The face and skin folds are more sensitive, and the choice of medicine for these areas must be precise; prolonged unsupervised use can cause side effects.

![Eczema treatment at a dermatology clinic](/images/services/eczema-treatment.webp)

For some people, medicines such as tacrolimus or pimecrolimus are considered as non-steroid options. Moderate to severe eczema that does not respond to standard treatment may need phototherapy, systemic medicines or targeted therapies. Choosing these options should be based on a specialist assessment and careful monitoring of side effects.

### Controlling itch and skin care

Keeping nails short, keeping the environment cool, using a cool compress and moisturising can help reduce itching. Soft cotton clothing may be more tolerable than rough fabrics. During inflammation the skin is more sensitive to exfoliants, retinol, fragrances and some active ingredients, so simplify your routine and avoid unnecessary products.

Peels, cosmetic lasers or invasive procedures on inflamed skin should be postponed until a doctor has assessed the condition. Once the disease is under control, a gradual return to cosmetic products or procedures can be decided together.

### When should you see a specialist?

A specialist examination is needed if the itching is severe, disturbs sleep, the lesions are widespread, the skin is cracking, or usual treatments have not worked. Pus, yellow crusts, increasing pain, warmth of the skin, rapid spreading redness or fever may indicate infection and should be assessed quickly. New eczema in adults, or lesions that do not respond to treatment, also need other diagnoses to be considered.

### Frequently asked questions

### Is eczema contagious?

No. Eczema is not passed on through handshakes or ordinary skin contact.

### Is there a definite cure for eczema?

Atopic dermatitis is usually a chronic condition that may have flare-ups and calm periods. With good care and suitable treatment, symptoms can be controlled.

### Is a moisturiser alone enough?

In mild cases it may help a great deal, but moderate or severe inflammation usually needs prescribed medicine.

### Conclusion

Eczema is not just simple dry skin. It is an inflammatory condition involving barrier damage, itching and periodic flare-ups. Regular moisturising, identifying your personal triggers, gentle cleansing and appropriate medical treatment can control symptoms. If you have severe itching, widespread lesions or signs of infection, do not delay seeing a dermatologist.

**Medical note:** This article is for general information and does not replace medical diagnosis or treatment.

### Reliable sources

- [American Academy of Dermatology: Atopic dermatitis treatment](https://www.aad.org/public/diseases/eczema/types/atopic-dermatitis/treatment)
- [American Academy of Dermatology: Understanding atopic dermatitis](https://www.aad.org/public/diseases/eczema/types/atopic-dermatitis)
`,
  },
  '17': {
    author: 'Dr. Mohammad Javad Nakhaei',
    title: 'Toenail Fungus: Early Signs, Causes, Diagnosis and Treatment',
    seoTitle: 'Toenail Fungus: Symptoms, Spread and Treatment | Parisima Clinic',
    excerpt: 'Yellowing, thickening and crumbling toenails can be a sign of fungal infection. Learn how to recognise it, how it is diagnosed, which treatments work, and how long recovery takes.',
    keywords: 'toenail fungus, nail fungus, nail fungus symptoms, nail fungus treatment, foot nail infection, onychomycosis, prevent nail fungus, Parisima, Pari-Sima, Zafaraniyeh',
    category: 'Skin & Hair',
    imageAlt: 'Dry, irritated skin in nail fungus care',
    date: 'Nov 7, 2026',
    readTime: '7 min',
    content: `
Changes in the colour or thickness of a toenail can be embarrassing and can make wearing sandals uncomfortable. One common cause of these changes is a fungal nail infection, or onychomycosis. This infection mostly affects the toenails and can gradually cause yellowing, whitening or browning, brittleness and debris building up under the nail.

However, not every yellow or thick nail is fungal. Repeated trauma from shoes, nail psoriasis and some other conditions can look similar. Diagnosis before starting treatment matters, because the wrong medicine can delay finding the real cause. Treating nail fungus usually takes time, because the nail needs to grow to replace the affected part.

### What is nail fungus?

Nail fungus is an infection that can involve the nail plate and the tissue beneath it. Fungi grow best in warm, damp environments and can reach the nail from the skin of the foot or from a contaminated environment. In some people the infection starts in the skin between the toes and then involves the nail. Toenail infection is more common than fingernail infection, because the feet stay for long periods in closed shoes and in damp conditions.

### Early signs of toenail fungus

A change in colour of part of the nail to yellow, white or brown is one of the common signs. The nail may become thicker, its edge may crumble, or crust-like debris may collect under the plate. In some cases the nail separates from the bed or loses its normal shape. A mild infection may not hurt, but in advanced stages pressure from shoes can cause discomfort.

If the nail has become painful, makes walking difficult, or the skin around it is red and swollen, a medical assessment is important. People with diabetes, poor circulation or a weakened immune system should have changes in the nails and skin of the feet checked early.

### How does nail fungus spread?

Fungi can survive in damp places such as public showers, changing rooms, swimming pools and closed shoes. Walking barefoot in these areas, sharing towels or nail tools, and wearing damp shoes can increase the risk of contact with the fungus. Contact with the skin of an infected foot may also help the infection spread.

Heavy foot sweating, nail injury, poor circulation, diabetes, older age or a weak immune system can increase the chance of infection or make treatment harder. Having nail fungus does not necessarily mean poor hygiene; environmental and underlying factors also play a role.

### Is every yellow nail a fungal infection?

No. Injury from tight or sports shoes, psoriasis, eczema, changes linked to ageing and some other problems can also alter the colour and thickness of a nail. A dermatologist will examine the nails and may take a light scraping or a small sample from the affected part. Examining the sample under a microscope or running laboratory tests can confirm whether fungus is present and help choose the right treatment.

### Topical treatment with antifungal medicines

For mild or limited infections, your doctor may recommend a prescribed antifungal solution or nail lacquer. These products must be used as directed and for a long time; topical treatment of toenails can continue for months. Keeping the nail short and carefully thinning the thickened part by a trained person can help the medicine penetrate better.

![Dry, irritated skin that needs restorative care](/images/articles/parisima-eczema-02.webp)

Ordinary antifungal skin creams are not always sufficient to treat an infection inside the nail, because the medicine has difficulty penetrating the nail plate. Using a skin cream without a diagnosis and expecting the nail to be fully treated may therefore not work.

### When are oral medicines needed?

If several nails are involved, the infection is widespread or severe, or topical treatment is not suitable, your doctor may consider an oral antifungal. The choice of medicine depends on the type of fungus, liver health, underlying conditions, other medicines being taken and the possibility of pregnancy. Some oral medicines can interact with other drugs or need laboratory monitoring, so never start one on your own.

### Why does treatment take so long?

Even after the infection is controlled, the discoloured part of the nail does not disappear straight away. The nail has to grow so that healthy nail gradually replaces the damaged section. A big toenail may need a year or more to grow completely. For this reason, success cannot be judged from the appearance of the nail in the first few weeks; regular follow-up and correct use of medicine are important.

### Can laser treat nail fungus?

Some centres advertise lasers to improve the appearance of nails or treat fungus, but the evidence and approvals should be checked carefully. A laser should not be considered a definite replacement for prescribed antifungal treatment. If a laser treatment is suggested, ask your doctor about its exact purpose, the evidence for its effectiveness, its limitations, its cost and the chance of recurrence.

### How to prevent infection and recurrence

Dry your feet thoroughly after bathing, especially between the toes. Wear clean, breathable socks and dry damp shoes before wearing them again. In changing rooms, public baths and around pools, use your own sandals, and do not share towels, nail clippers or files with others. Manicure and pedicure tools must be properly disinfected.

![Foot and nail care that keeps the area clean and dry](/images/articles/parisima-eczema-01.webp)

If athlete's foot is also present, treating it matters, because it can be a source of recurrent nail infection. Avoid picking or deeply cutting the corners of the nail, and if there is pain or inflammation, postpone nail cosmetic services until the nail has been assessed.

### Frequently asked questions

### Is nail fungus contagious?

Fungus can spread through contact with skin, nails, or contaminated surfaces and tools. Good hygiene and not sharing personal items reduce the risk.

### Will filing the nail get rid of the fungus?

No. The fungus can remain in the nail plate and the tissue beneath it, and filing alone does not treat the infection.

### How long does it take for the nail to look normal?

It depends on the severity of the infection and the speed of nail growth. A big toenail may need a year or more to grow completely.

### Conclusion

Toenail fungus can cause discolouration, thickening, crumbling and separation of the nail, but it must be distinguished from similar problems. Testing a nail sample when necessary, choosing a suitable topical or oral treatment, completing the full course and keeping the feet hygienic all help control the infection. If the nail has changed shape, is painful, or several nails are affected, see a dermatologist for an assessment.

**Medical note:** This article does not replace an examination or a prescription from a doctor.

### Reliable sources

- [American Academy of Dermatology: Nail fungus treatment](https://www.aad.org/public/diseases/a-z/nail-fungus-treatment)
- [American Academy of Dermatology: Nail fungus symptoms](https://www.aad.org/public/diseases/a-z/nail-fungus-symptoms)
- [British Association of Dermatologists: Fungal nail infections](https://www.bad.org.uk/pils/fungal-nail-infections)
`,
  },
};

export const EN: LocaleContent = {
  clinic,
  doctors: mergeById(DOCTORS, doctorsOv),
  services: mergeById(SERVICES, servicesOv).map((s) => ({ ...s, doctorName: doctorsOv[s.doctorId]?.name ?? s.doctorName })),
  faqs: mergeById(FAQ_ITEMS, faqOv),
  articles: mergeById(ARTICLES, articlesOv),
};

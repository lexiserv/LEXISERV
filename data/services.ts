export interface ServiceDetail {
  slug: string;
  title: string;
  category: "Business Registration" | "Intellectual Property" | "Legal Documentation";
  tagline: string;
  overview: string;
  benefits: string[];
  process: { title: string; desc: string }[];
  requirements: string[];
  faqs: { question: string; answer: string }[];
}

export const SERVICES_DATA: Record<string, ServiceDetail> = {
  "trademark-registration": {
    slug: "trademark-registration",
    title: "Trademark Registration",
    category: "Intellectual Property",
    tagline: "Secure your brand identity, logo, and intellectual assets.",
    overview: "A trademark is a unique intellectual property asset that distinguishes your goods or services from your competitors. In India, trademark registration helps secure exclusive ownership rights and protects your business logo, slogan, name, or design from unauthorized exploitation. LEXISERV guides you seamlessly through brand search, application filing, and compliance responses.",
    benefits: [
      "Exclusive Legal Rights to your custom brand identity",
      "Creates brand equity and intangible company asset value",
      "Acts as a powerful statutory deterrent against counterfeiters",
      "Confers the right to proudly display the ® symbol next to your logo",
      "Protects global extensions and brand expansion"
    ],
    process: [
      { title: "Trademark Search", desc: "Detailed statutory similarity assessment to verify brand uniqueness and minimize potential conflicts." },
      { title: "Application Compilation", desc: "Our specialists compile all mandatory details, logo dimensions, and class registrations." },
      { title: "Status Tracking & Hearing Support", desc: "We actively track compliance files and assist you with objection answers or hearing representation." }
    ],
    requirements: [
      "Logo artwork / brand name in high resolution style",
      "Executed Power of Attorney (Form TM-48)",
      "Applicant incorporation certificate or personal identification proofs",
      "User Affidavit (if trademark is already historically active in India)"
    ],
    faqs: [
      { question: "How long does the Indian Trademark process typically take?", answer: "Once we file the application, you can immediately begin using the code 'TM'. The full statutory examination, advertisement, opposition window, and registration takes 12 to 18 months." },
      { question: "What are 'Classes' in Trademark filing?", answer: "Trademarks are categorized into 45 separate classes under the Nice Classification system. Classes 1 to 34 represent physical goods, while 35 to 45 represent professional services. We optimize your selection." },
      { question: "Can I trademark a color, slogan, or sound?", answer: "Yes. Slogans, custom color combinations, and sound signatures are eligible, provided they possess clean, distinctive characteristics identifying your service." }
    ]
  },
  "llp-registration": {
    slug: "llp-registration",
    title: "LLP Registration",
    category: "Business Registration",
    tagline: "The perfect corporate container combining limited liability with operational flexibility.",
    overview: "A Limited Liability Partnership (LLP) is a highly preferred hybrid corporate vehicle under the Ministry of Corporate Affairs (MCA). It integrates the organizational flexibility of traditional partnership firms with the secure limited liability shield of a Private Limited company. Minimal audit compliance thresholds and zero capital restrictions make LLPs incredibly popular for service sector firms and startups.",
    benefits: [
      "Shields founders from personal liability claims",
      "Lower regulatory compliance and audit overhead compared to Pvt Ltd companies",
      "No mandatory minimum capital requirement to initiate registration",
      "Separate legal entity status in Indian banking and courts",
      "Fewer corporate tax complexities with flexible profit distribution"
    ],
    process: [
      { title: "Digital Signatures (DSC)", desc: "Obtaining designated Digital Signature Certificates for all proposed partners." },
      { title: "Name Approval (RUN-LLP)", desc: "Submission of desired trade names for statutory approval by the Central Registration Centre." },
      { title: "FiLLiP Filing", desc: "Comprehensive submission of incorporation files, office registry documents, and partner credentials to MCA." },
      { title: "LLP Agreement Drafting", desc: "Custom drafting of partner rights, definitions, and operational covenants within 30 days of registration." }
    ],
    requirements: [
      "PAN Card and Aadhaar of all proposed partners",
      "Recent passport-sized photographs of partners",
      "Recent utility bills (Electricity/Gas) of the proposed primary registered office",
      "NOC from the property owner where office will be registered"
    ],
    faqs: [
      { question: "What is the minimum partner count for an LLP?", answer: "An LLP must have at least two designated partners. There is no upper limit on the maximum partner count." },
      { question: "Are audits mandatory for all LLPs?", answer: "No. Statutory audit of an LLP is required only if its annual turnover exceeds ₹40 Lakhs, or its capital contribution exceeds ₹25 Lakhs." },
      { question: "Can an NRI be a partner in an Indian LLP?", answer: "Yes, an NRI can serve as a partner. However, at least one designated partner must be a resident of India." }
    ]
  },
  "msme-registration": {
    slug: "msme-registration",
    title: "MSME Registration",
    category: "Business Registration",
    tagline: "Unlock standard government subsidies, dynamic credit lines, and legal protections.",
    overview: "Micro, Small, and Medium Enterprises (MSME) also referred to as Udyam Registration, is a direct portal initiative by the Ministry of MSME. It provides key operational, credit, and legal benefits to small businesses, trading units, and micro manufacturers. From interest rate rebates to statutory shield against payment delays, Udyam Registration is a vital compliance step for Indian businesses.",
    benefits: [
      "Collateral-free credit lines from public sector banks under CGTMSE",
      "Powerful statutory protection against delayed payments (MSME Samadhaan)",
      "Dynamic concessions on government electricity tariffs and patent registrations",
      "Direct entry and preferential scoring in government tenders",
      "ISO certification reimbursement benefits"
    ],
    process: [
      { title: "Classification Audit", desc: "A review of investment in plant/machinery and annual turnover to determine the micro-small-medium bracket." },
      { title: "Udyam Profile Setup", desc: "Integration with Aadhaar and verified PAN/GST credentials to automatically pull financial values." },
      { title: "Certificate Dispatch", desc: "Instant retrieval of the lifetime Udyam Registration Certificate containing your dynamic QR." }
    ],
    requirements: [
      "Aadhaar card of the primary proprietor or authorized partner",
      "PAN Card of the business or individual proprietor",
      "GST Number (where applicable based on turnover thresholds)",
      "Bank Account details including clean IFSC mapping"
    ],
    faqs: [
      { question: "What are the investment thresholds for Micro-classification?", answer: "An enterprise is Micro if investment in plant, machinery, or equipment does not exceed ₹1 Crore, and annual turnover does not exceed ₹5 Crores." },
      { question: "Is MSME registration mandatory in India?", answer: "While not legally mandatory, it is highly recommended due to the massive corporate benefits, bank credit support, and dynamic interest rate cuts." },
      { question: "Does Udyam registration require renewal?", answer: "No. The Udyam certificate features a lifetime-valid QR code and requires no periodic renewal fee." }
    ]
  },
  "fssai-registration": {
    slug: "fssai-registration",
    title: "FSSAI Registration & License",
    category: "Business Registration",
    tagline: "Mandatory statutory compliance under FSSAI for all food business operators.",
    overview: "The Food Safety and Standards Authority of India (FSSAI) regulates all entities engaged in processing, manufacturing, packaging, storing, transporting, or distributing food items. Whether you are a cloud kitchen, food packaging startup, local distributor, or high-end importer, securing the appropriate FSSAI Registration or License is highly critical to avoid heavy compliance penalties.",
    benefits: [
      "Saves your establishment from costly statutory compliance fines",
      "Establishes immediate consumer trust regarding food safety and processing standards",
      "Facilitates seamless listing on popular food delivery apps (e.g., Swiggy, Zomato)",
      "Empowers simple scaling, franchising, and logistics handling",
      "Enables food export and international trade compliance"
    ],
    process: [
      { title: "Scope Classification", desc: "Review of monthly volume thresholds to determine if Registration, State License, or Central License applies." },
      { title: "Documentation & SOP Upload", desc: "Compiling business layout maps, critical testing certifications, and food category classifications." },
      { title: "FoSCoS Portal Submission", desc: "Formal submission to FSSAI desk officers and proactive management of statutory queries." }
    ],
    requirements: [
      "NOC/Rent agreement of the business premises",
      "Government photo coordinates of partners or proprietor",
      "List of proposed food processing categories and ingredients",
      "Equipments list / blueprint of machinery layout (for larger manufactures)"
    ],
    faqs: [
      { question: "Who needs a simple FSSAI Registration vs. State License?", answer: "Food businesses with an annual turnover of under ₹12 Lakhs require a basic FSSAI Registration. State Licenses are for businesses with turnover between ₹12 Lakhs and ₹20 Crores." },
      { question: "What is the validity period of an FSSAI License?", answer: "You can apply for FSSAI validity ranging from 1 to 5 years. Renewal applications must be initiated before the current license expires." },
      { question: "Do cloud kitchens require separate FSSAI permits?", answer: "Yes. Every commercial food preparing unit, including cloud kitchens operating from home or warehouse, must have a valid FSSAI permit." }
    ]
  },
  "proprietorship-registration": {
    slug: "proprietorship-registration",
    title: "Proprietorship Registration",
    category: "Business Registration",
    tagline: "The simplest, fastest method to initiate and structure a business as a single founder.",
    overview: "A Sole Proprietorship is the most common business form in India for personal consultations, localized stores, and individual agency services. It maps business operations directly to a single person. Because there is no separate MCA incorporation standard, proprietorship registration involves obtaining state-level tax, labor, and municipal compliance licenses to facilitate easy bank current account setup.",
    benefits: [
      "Complete unilateral control over all operational management and profit margins",
      "Absolute minimum setup expenses and zero continuous MCA filings",
      "Tax filing remains integrated with the owner's personal income tax rates",
      "Incredibly fast setup - begin professional billing within a few business days",
      "Easy dissolution when required with zero complex corporate procedures"
    ],
    process: [
      { title: "Tax Compliance Strategy", desc: "Evaluating whether GST, MSME, or Shop & Establishment acts are the ideal banking anchors." },
      { title: "License Filing", desc: "Obtaining professional certificates (Registration under Shop Act, MSME, or GST/Professional Tax)." },
      { title: "Current Bank Account Validation", desc: "Combining approved certifications to authorize physical bank current accounts." }
    ],
    requirements: [
      "PAN Card and Aadhaar of the primary proprietor",
      "Electricity Bill / Rent Agreement of the chosen office space",
      "NOC from the landlord of the premium workspace",
      "Functional Indian raw mobile number registered with Aadhaar"
    ],
    faqs: [
      { question: "Is a sole proprietorship a separate legal entity?", answer: "No. The proprietor and the proprietorship are recognized as a single tax entity. All liabilities and assets belong directly to the owner." },
      { question: "Which registration is best to open a current bank account?", answer: "Most banks require any two government-issued certificates (such as Shop Act, GST, MSME Udyam, or Professional Tax registration) to open a commercial Current Account." },
      { question: "Can I convert my proprietorship into a Private Limited or LLP later?", answer: "Yes, you can easily transfer assets and convert your running proprietorship into an LLP or Pvt Ltd container as operations scale." }
    ]
  },
  "copyright-registration": {
    slug: "copyright-registration",
    title: "Copyright Registration",
    category: "Intellectual Property",
    tagline: "Legally secure your creative works, software codes, books, and artistic assets.",
    overview: "Copyright protection is a vital shield for authors, programmers, designers, musicians, and artists. Governed by the Copyright Act of 1957 in India, copyright registration secures exclusive moral and economic exploitation rights over original literary, dramatic, musical, artistic, cinematograph film work, and raw software scripts. LEXISERV helps clear copyright registry hurdles to give you full actionable ownership.",
    benefits: [
      "Establishes a solid public record of authorship and creative origin",
      "Facilitates legal standing to sue for absolute statutory damages in infringement",
      "Allows creators to licensing / sell duplication, translation, and media rights",
      "Protects original software source code and API frameworks from unauthorized mirroring",
      "Lifetime security - lasts for the creator's lifetime plus 60 additional years"
    ],
    process: [
      { title: "Filing of Application", desc: "Formal submission of Form XIV containing classes, creative ownership specifications, and description." },
      { title: "Mandatory No-Objection Period", desc: "Monitoring a 30-day registry hold for public objections regarding authorship claims." },
      { title: "De-novo Evaluation", desc: "Assisting through formal examiner reviews and handling discrepancy updates or objections." }
    ],
    requirements: [
      "Three copies of the physical or digital creative work",
      "Explicit No Objection Certificate (NOC) from any publisher or illustrator",
      "NOC from the employee or developer (for commercial custom Software Code)",
      "Applicant ID proofs and Power of Attorney"
    ],
    faqs: [
      { question: "Can I copyright my business idea?", answer: "No. Copyright protects the original tangible expression of an idea (like a written book outline, source code, or video), but not the concept or idea itself." },
      { question: "Is software code protected under patent or copyright in India?", answer: "In India, software codes and custom computer programs are protected primarily under Copyright as literary works." },
      { question: "Will my Indian copyright be recognized internationally?", answer: "Yes. India is a signatory to the Berne Convention, meaning your Indian copyright is recognized in over 170 countries." }
    ]
  },
  "contract-drafting": {
    slug: "contract-drafting",
    title: "Contract Drafting & Review",
    category: "Legal Documentation",
    tagline: "Waterproof legal agreements customized for your business compliance.",
    overview: "Ambiguous, poorly drafted templates expose businesses to massive litigation risks, non-payment, and partner disputes. Custom, robust contract drafting is essential to minimize liabilities and secure payment covenants. At LEXISERV, we create tailored, practical commercial contracts. From vendor agreements to founder equity vesting, we review and draft keeping your core business interests fully secure.",
    benefits: [
      "Eliminates ambiguous sentences that invite legal vulnerabilities",
      "Ensures clear, legally actionable payment milestones and dispute terms",
      "Protects proprietary IP assets, trade secrets, and non-disclosure clauses",
      "Enhances brand authority during corporate negotiations",
      "Mitigates court litigation risks via clear arbitration and mediation clauses"
    ],
    process: [
      { title: "Scope Consultancy", desc: "Briefing call to map out specific commercial risks, delivery milestones, and timelines." },
      { title: "First Custom Draft", desc: "Our contract specialists write the agreement from scratch, ensuring perfect clause structuring." },
      { title: "Iterative Review", desc: "Collaboration with the client's team to refine constraints, modify values, and complete execution guidelines." }
    ],
    requirements: [
      "Detailed briefing regarding parties, commercial terms, and deliverables",
      "Specific transaction values, currency targets, and regional jurisdictions",
      "Existing drafts or templates (in case of a comprehensive Contract Review request)"
    ],
    faqs: [
      { question: "What are the most absolute must-have agreements for early startups?", answer: "Co-founder Agreements, Non-Disclosure Agreements (NDA), Service Level Agreements (SLA), Master Service Agreements (MSA), and detailed Employment/Consultant Contracts." },
      { question: "Is an email discussion considered a valid digital contract?", answer: "Under the Information Technology Act of 2000, exchange of emails demonstrating mutual assent can constitute a legally binding agreement, provided standard contract elements are met, but a signed contract is vastly superior." },
      { question: "What is the difference between drafting and reviewing?", answer: "Drafting is building a brand-new custom contract from your raw commercial goals. Reviewing is auditing an external vendor's agreement to identify compliance risks or unfavorable clauses." }
    ]
  },
  "legal-documentation": {
    slug: "legal-documentation",
    title: "Comprehensive Legal Documentation",
    category: "Legal Documentation",
    tagline: "Bespoke legal documents, business policies, and professional notices.",
    overview: "A highly organized corporate compliance posture rests on accurate internal and external legal documentation. Whether your web app needs custom digital policies, or your company requires formal partnership deeds, structured employment letters, or verified board resolutions, LEXISERV delivers legally compliant documents engineered to simplify your operational workflow.",
    benefits: [
      "Deters employee, vendor, or customer disputes from escalating",
      "Full alignment with modern digital consumer laws (IT Act, GDPR, and DPDP rules)",
      "Protects and secures critical enterprise equity and management policies",
      "Increases enterprise value during VC funding due diligence",
      "Provides organized pathways for business transformations and mergers"
    ],
    process: [
      { title: "Document Need Identification", desc: "Consultation to review your target jurisdiction, commercial context, and operational requirements." },
      { title: "Design & Drafting", desc: "Formulation of legal, pristine drafts with standard compliance formats." },
      { title: "Execution Advisory", desc: "Guidance on appropriate stamp duty rates, legal notary processes, or board signings." }
    ],
    requirements: [
      "Corporate details, registration IDs, or physical addresses",
      "Explicit guidelines on terms, operational bounds, or governance constraints",
      "Identification records of the executing parties"
    ],
    faqs: [
      { question: "Are online platform Policies (Terms of Service, Privacy Policy) legally required?", answer: "Yes. Consumer protection laws and digital data standard regulations make it mandatory for online services to maintain clear, accessible Terms of Use and Privacy Policies." },
      { question: "What is stamp duty and why is it necessary?", answer: "Stamp duty is an indirect tax paid to state governments to validate physical documents in a court of law. Executing legal documents on insufficient stamp papers can invalidate them." },
      { question: "Do you supply customized templates?", answer: "We draft customized documents matching your specific operational facts. Static templates fail to cover unique transaction liabilities." }
    ]
  },
  "rent-agreements": {
    slug: "rent-agreements",
    title: "Rent Agreements (Residential & Commercial)",
    category: "Legal Documentation",
    tagline: "Waterproof landlord-tenant contracts. Clear clauses, fast execution, secure assets.",
    overview: "We facilitate streamlined drafting and advisory for rent agreements, lease deeds, and leave & license agreements. Our solutions cater to residential tenants, commercial landlords, retail stores, and co-working registrations. We ensure compliance with the Maharashtra Rent Control Act and respective state lease laws to protect security deposits and property assets.",
    benefits: [
      "Strict legal clarity on lock-in periods, annual escalations, and notice policies",
      "Secures the landlord's property recovery rights and guards against illegal tenancy claims",
      "Secures landlord-retained security deposits and handles maintenance allocations clearly",
      "Allows smooth registration for commercial GST or local postal compliance",
      "Eliminates disputes regarding utility consumption, wear-and-tear, or repair costs"
    ],
    process: [
      { title: "Input Verification", desc: "Validation of ownership records, tenant security details, and agreed commercial terms." },
      { title: "Agreement Customization", desc: "Tailoring clauses specifying lock-in periods, escalations, repairs, and dispute limits." },
      { title: "E-Execution Guidance", desc: "Step-by-step assistance with stamp duties, physical notarization, or government registration support." }
    ],
    requirements: [
      "Property ownership proofs (such as Index-2, Registry Copy, or recent tax receipt)",
      "Aadhaar and PAN details of the landlord and the incoming tenant",
      "Selected commercial tenancy variables (deposit, rent, increments, lock-in duration)"
    ],
    faqs: [
      { question: "What is the typical lock-in period in leasing contracts?", answer: "In commercial properties, the standard lock-in period sits between 1 to 3 years. Residential agreements usually do not feature strict lock-in limits, or keep it under 6 months." },
      { question: "Why are lease agreements usually executed for 11 months?", answer: "Under the Registration Act of 1908, lease agreements under 12 months do not mandate expensive compulsory registration with sub-registrars, saving heavy registration charges." },
      { question: "How does commercial GST interact with rent?", answer: "Rent received for letting out commercial properties is taxable under GST (at 18%) if the landlord's aggregate yearly turnover exceeds normal state thresholds." }
    ]
  },
  "affidavits-notarization-support": {
    slug: "affidavits-notarization-support",
    title: "Affidavits & Notarization Support",
    category: "Legal Documentation",
    tagline: "Hassle-free preparation of standard declarations and official notarization assistance.",
    overview: "Official declarations, name corrections, signature validations, single-parent affidavits, and loss of certificates require standard preparation on physical stamp paperwork with authentic legal notarization. LEXISERV provides standard, premium assistance across Mumbai and rest of India to compile accurate legal declarations and secure formal notary support.",
    benefits: [
      "Provides legally binding declarations acceptable across all government and private banks",
      "Fast compilation - perfect formatting prevents multiple rejection loops at official desks",
      "Authorized notary validation prevents challenges to document authenticity in local courts",
      "Ensures exact municipal stamp duty values are applied based on state laws",
      "Hassle-free process to rectify passport, visa, or land registry mismatches"
    ],
    process: [
      { title: "Drafting the Declaration", desc: "Compiling the facts, details, and legal standard formats into an error-free template document." },
      { title: "Stamp Stamp Audit", desc: "Determining and procuring the legal stamp sheet of correct municipal denomination." },
      { title: "Notary Verification Support", desc: "Coordinating with licensed notaries public to finalize registrations and stamp seals." }
    ],
    requirements: [
      "Explicit list of declarations or facts to assert",
      "Supporting identity credentials (such as passport, birth certificate, Aadhaar, or municipal records)",
      "Proof of address of the declaring applicant"
    ],
    faqs: [
      { question: "What is a Notary Public?", answer: "A Notary Public is a legal practitioner appointed by state or central governments to witness physical signatures, certify true copies, and guard against document forgery." },
      { question: "Does notarization make a false declaration legal?", answer: "No. Making a false declaration on a notarized affidavit is a criminal offense under Sections 191, 193, and 199 of the Indian Penal Code." },
      { question: "Can affidavits be drafted digitally?", answer: "Affidavits require physical printing on authorized physical or e-stamp papers and a wet signature in the presence of an authorized notary public." }
    ]
  },
  "document-review-due-diligence": {
    slug: "document-review-due-diligence",
    title: "Document Review & Due Diligence",
    category: "Legal Documentation",
    tagline: "We review your key documents and provide our dynamic inputs and feedback.",
    overview: "Entering into transactions, leases, partnerships, or registrations with un-audited documentation poses significant hidden risks. Our Document Review & Due Diligence service provides a meticulous evaluation of your existing papers, agreements, or application assets. We trace regulatory exposures, structural errors, and unfavorable liability covenants, and provide clear strategic feedback directly to you.",
    benefits: [
      "Identifies unfavorable boilerplate or hidden indemnity liabilities before executing documents",
      "Verifies alignment with active statutory regulations and local compliance rules",
      "Delivers itemized feedback and strategic inputs for negotiation leverage",
      "Protects personal and corporate capital allocations against non-standard breach penalties",
      "Provides reassurance and clarity regarding complex legal definitions and terms"
    ],
    process: [
      { title: "Document Submission", desc: "Submit your existing draft, lease template, property papers, or registration dossiers securely." },
      { title: "Meticulous Due Diligence", desc: "Our specialists review every clause, condition, and regulatory parameter to identify compliance and financial gaps." },
      { title: "Advisory Feedback", desc: "We provide comprehensive inputs, clear options, and feedback on corrections or updates required to protect your interest." }
    ],
    requirements: [
      "The complete digital copies of the documents or agreements to be audited",
      "Brief on the commercial context, deal background, or targets of the transaction",
      "Any supporting correspondence or prior drafts relevant to the review"
    ],
    faqs: [
      { question: "What documents can be submitted for review?", answer: "We review Master Service Agreements, SaaS license terms, commercial property title deeds, residential leases, partnership charters, and business filing dossiers." },
      { question: "Will my sensitive transaction documents be kept confidential?", answer: "Yes. All materials submitted to us are isolated under strict security protocols and governed by our strict professional non-disclosure guidelines." },
      { question: "How long does a typical Document Review take?", answer: "A thorough audit and feedback memorandum is compiled and delivered efficiently within a clean timeline once requirements are satisfied." }
    ]
  }
};

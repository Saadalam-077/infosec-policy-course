import React, { useState } from 'react';

const LabLesson = ({ labNum, user, onNavigate, onExerciseComplete }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [showExercise, setShowExercise] = useState(false);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  const labData = {
    1: {
      title: "Introduction to Information Security", titleAr: "مقدمة في أمن المعلومات", icon: "🛡️",
      videos: [{ id: "inWWhr5tnEA", title: "What is Information Security?" }, { id: "sdpxddDzXfE", title: "CIA Triad Explained" }],
      content: [
        { type: "intro", title: "Welcome to Lab 1", text: "Understand the fundamentals of information security and the CIA Triad." },
        { type: "concept", title: "What is Information Security?", text: "Information Security protects data from unauthorized access, use, disclosure, or destruction.", points: ["Protects digital and physical assets", "Prevents unauthorized access", "Ensures business continuity", "Reduces financial/reputational risks", "Applies to people, processes, technology"] },
        { type: "concept", title: "The CIA Triad", text: "Three pillars of information security:", points: ["🔒 Confidentiality - Only authorized access", "✅ Integrity - Data accuracy and unaltered", "⏰ Availability - Data accessible when needed", "All three must be addressed", "Foundation of security policies"] },
        { type: "concept", title: "Types of Threats", text: "Common security threats:", points: ["🦠 Malware - Viruses, ransomware", "🎣 Phishing - Social engineering", "👤 Insider Threats - Malicious employees", "🔓 Unauthorized Access - Hackers", "💥 DDoS - Overwhelming systems"] },
        { type: "practice", title: "🔬 Practice", tasks: ["List 3 confidentiality controls you use daily", "Identify how your university maintains integrity", "Name 5 services requiring high availability", "Research a recent breach - which CIA element failed?"] }
      ],
      exercises: [
        { q: "CIA stands for:", options: ["Central Intelligence Agency", "Confidentiality, Integrity, Availability", "Computer Information Access", "Critical Assets"], correct: 1 },
        { q: "Confidentiality ensures:", options: ["Data accuracy", "Data availability", "Only authorized access", "Data backup"], correct: 2 },
        { q: "Integrity means:", options: ["Encrypted", "Unaltered and accurate", "Available 24/7", "Classified"], correct: 1 },
        { q: "Which is NOT a threat?", options: ["Phishing", "Malware", "Firewall", "Ransomware"], correct: 2 },
        { q: "Availability ensures:", options: ["Secrecy", "Accuracy", "Accessible when needed", "Encryption"], correct: 2 }
      ]
    },
    2: {
      title: "Security Policy Fundamentals", titleAr: "أساسيات سياسة الأمان", icon: "📜",
      videos: [{ id: "CivG_2UqKMg", title: "Security Policies Explained" }, { id: "i6vKjDEHvvA", title: "Writing Policies" }],
      content: [
        { type: "intro", title: "Welcome to Lab 2", text: "Learn what security policies are and how to develop them." },
        { type: "concept", title: "What is a Security Policy?", text: "A formal document outlining how an organization protects assets.", points: ["Defines acceptable use", "Establishes responsibilities", "Sets guidelines", "Defines consequences", "Foundation for security"] },
        { type: "concept", title: "Types of Policies", text: "Different policy types:", points: ["📋 Organizational - Strategic direction", "💻 System-Specific - Technical requirements", "🔧 Issue-Specific - Email, BYOD", "📝 Standards - Mandatory", "📖 Guidelines - Recommended", "🔄 Procedures - Step-by-step"] },
        { type: "concept", title: "Policy Components", text: "Every policy should include:", points: ["Purpose - Why it exists", "Scope - Who it applies to", "Policy Statement - The rules", "Roles - Who does what", "Enforcement - Consequences", "Review Date - When to update"] },
        { type: "practice", title: "🔬 Practice", tasks: ["Read your university's IT policy", "Identify the 6 components", "Draft a simple password policy", "List 5 behaviors AUP should prohibit"] }
      ],
      exercises: [
        { q: "A security policy is:", options: ["Software", "Formal document", "Hardware", "Antivirus"], correct: 1 },
        { q: "AUP stands for:", options: ["Advanced Protocol", "Acceptable Use Policy", "Automated Process", "Access Permissions"], correct: 1 },
        { q: "NOT a policy component:", options: ["Purpose", "Scope", "Antivirus software", "Enforcement"], correct: 2 },
        { q: "Standards are:", options: ["Optional", "Mandatory", "Software", "Training"], correct: 1 },
        { q: "Policies should be reviewed:", options: ["Never", "Once", "Regularly", "After breaches only"], correct: 2 }
      ]
    },
    3: {
      title: "Risk Assessment & Management", titleAr: "تقييم وإدارة المخاطر", icon: "⚠️",
      videos: [{ id: "JoEc8pfoqSE", title: "Risk Assessment" }, { id: "M1sZpkpTgTU", title: "Risk Management" }],
      content: [
        { type: "intro", title: "Welcome to Lab 3", text: "Learn to identify, assess, and manage security risks." },
        { type: "concept", title: "Understanding Risk", text: "Risk = Threat × Vulnerability × Impact", points: ["Threats - Potential causes", "Vulnerabilities - Weaknesses", "Impact - Consequences", "Risk can only be managed, not eliminated"] },
        { type: "concept", title: "Risk Assessment Steps", text: "Process to evaluate risks:", points: ["1. Asset Identification", "2. Threat Identification", "3. Vulnerability Assessment", "4. Impact Analysis", "5. Likelihood Assessment", "6. Risk Calculation"] },
        { type: "concept", title: "Risk Treatment", text: "Four options:", points: ["🛡️ Mitigate - Implement controls", "🔄 Transfer - Insurance, outsource", "✅ Accept - Monitor the risk", "🚫 Avoid - Eliminate activity"] },
        { type: "practice", title: "🔬 Practice", tasks: ["List 10 university assets", "Identify 5 threats to student data", "Create a 3x3 risk matrix", "Give examples of each treatment option"] }
      ],
      exercises: [
        { q: "Risk formula:", options: ["Threat + Vulnerability", "Threat × Vulnerability × Impact", "Impact - Threat", "Threat ÷ Impact"], correct: 1 },
        { q: "First assessment step:", options: ["Treatment", "Asset identification", "Acceptance", "Transfer"], correct: 1 },
        { q: "Transfer means:", options: ["Ignore", "Shift to third party", "Eliminate", "Accept"], correct: 1 },
        { q: "High impact + High likelihood =", options: ["Low risk", "Medium risk", "Critical risk", "Accepted"], correct: 2 },
        { q: "NIST RMF is a:", options: ["Software", "Risk framework", "Virus", "Encryption"], correct: 1 }
      ]
    },
    4: {
      title: "Access Control Policies", titleAr: "سياسات التحكم في الوصول", icon: "🔐",
      videos: [{ id: "JC2mWDJP7OQ", title: "Access Control" }, { id: "7FXNNPXYmBo", title: "Access Models" }],
      content: [
        { type: "intro", title: "Welcome to Lab 4", text: "Learn about access control mechanisms." },
        { type: "concept", title: "Access Control Basics", text: "Who can access what resources:", points: ["Identification - Who are you?", "Authentication - Prove it", "Authorization - What can you access?", "Accountability - Tracking actions"] },
        { type: "concept", title: "Authentication Factors", text: "Three types:", points: ["🔑 Something You Know - Passwords", "📱 Something You Have - Tokens", "👤 Something You Are - Biometrics", "MFA uses 2+ factors"] },
        { type: "concept", title: "Access Control Models", text: "Different approaches:", points: ["DAC - Owner decides", "MAC - System enforces labels", "RBAC - Based on job role", "ABAC - Based on attributes"] },
        { type: "concept", title: "Key Principles", text: "Important concepts:", points: ["Least Privilege - Minimum access needed", "Separation of Duties - Divide critical tasks", "Need to Know - Access only what's required"] },
        { type: "practice", title: "🔬 Practice", tasks: ["List authentication methods you use", "Explain why MFA is more secure", "Design 5 RBAC roles for a company", "Draft a password policy"] }
      ],
      exercises: [
        { q: "Authentication proves:", options: ["Access rights", "Who you are", "What you did", "Location"], correct: 1 },
        { q: "Something you have:", options: ["Password", "Fingerprint", "Security token", "PIN"], correct: 2 },
        { q: "RBAC stands for:", options: ["Risk-Based", "Role-Based Access Control", "Rule-Based", "Remote-Based"], correct: 1 },
        { q: "Least privilege means:", options: ["Maximum access", "Minimum needed", "No access", "Admin access"], correct: 1 },
        { q: "MFA requires:", options: ["One factor", "Two or more", "Only passwords", "Only biometrics"], correct: 1 }
      ]
    },
    5: {
      title: "Data Classification & Protection", titleAr: "تصنيف وحماية البيانات", icon: "📊",
      videos: [{ id: "KFUqUHGcH2c", title: "Data Classification" }, { id: "M_uRwYRdLcE", title: "Data Protection" }],
      content: [
        { type: "intro", title: "Welcome to Lab 5", text: "Learn to classify and protect data." },
        { type: "concept", title: "Data Classification", text: "Organizing data by sensitivity:", points: ["Prioritizes protection", "Ensures proper handling", "Supports compliance", "Reduces costs"] },
        { type: "concept", title: "Classification Levels", text: "Typical scheme:", points: ["🔴 Confidential - Highest protection", "🟠 Internal - For internal use", "🟢 Public - Can be shared", "Government: Top Secret, Secret, Confidential, Unclassified"] },
        { type: "concept", title: "Protection Techniques", text: "Technical controls:", points: ["Encryption - At rest and transit", "Access Controls - Restrict access", "Data Masking - Hide portions", "DLP - Prevent unauthorized transfer", "Backup - Ensure availability"] },
        { type: "practice", title: "🔬 Practice", tasks: ["Classify 10 types of university data", "Create handling procedures per level", "List 5 examples of PII", "Design a data destruction procedure"] }
      ],
      exercises: [
        { q: "Classification helps:", options: ["Create data", "Prioritize protection", "Delete data", "Share publicly"], correct: 1 },
        { q: "Confidential requires:", options: ["No protection", "Highest protection", "Public sharing", "Basic"], correct: 1 },
        { q: "PII stands for:", options: ["Private Internal", "Personal Identifiable Information", "Public Info", "Protected Internal"], correct: 1 },
        { q: "DLP prevents:", options: ["Creation", "Unauthorized transfer", "Backup", "Classification"], correct: 1 },
        { q: "Data lifecycle ends with:", options: ["Creation", "Storage", "Use", "Destruction"], correct: 3 }
      ]
    },
    6: {
      title: "Incident Response Policy", titleAr: "سياسة الاستجابة للحوادث", icon: "🚨",
      videos: [{ id: "FVZZ7R0gqrU", title: "Incident Response" }, { id: "n5PqapTRh2Q", title: "IR Team" }],
      content: [
        { type: "intro", title: "Welcome to Lab 6", text: "Learn to respond to security incidents." },
        { type: "concept", title: "Security Incidents", text: "Events threatening CIA:", points: ["Malware infections", "Unauthorized access", "Data breaches", "DDoS attacks", "Lost devices"] },
        { type: "concept", title: "IR Phases", text: "Incident response lifecycle:", points: ["1. Preparation - Build capabilities", "2. Detection - Identify incidents", "3. Containment - Limit damage", "4. Eradication - Remove threat", "5. Recovery - Restore operations", "6. Lessons Learned - Improve"] },
        { type: "concept", title: "IR Team Roles", text: "Key team members:", points: ["IR Manager - Leads response", "Security Analysts - Investigation", "IT Staff - System support", "Legal - Legal guidance", "Communications - Messaging"] },
        { type: "practice", title: "🔬 Practice", tasks: ["Create incident classification (Critical/High/Medium/Low)", "Draft IR team structure", "Write 30-minute breach checklist", "Create user notification template"] }
      ],
      exercises: [
        { q: "First IR phase:", options: ["Detection", "Preparation", "Recovery", "Containment"], correct: 1 },
        { q: "Containment aims to:", options: ["Find threat", "Limit damage", "Remove threat", "Restore"], correct: 1 },
        { q: "SIEM is for:", options: ["Backup", "Detection/monitoring", "Encryption", "Auth"], correct: 1 },
        { q: "Lessons learned helps:", options: ["Prevent all", "Improve response", "Hide incidents", "Blame"], correct: 1 },
        { q: "IR team includes:", options: ["Only IT", "Multiple roles", "Only management", "Only security"], correct: 1 }
      ]
    },
    7: {
      title: "Business Continuity & Disaster Recovery", titleAr: "استمرارية الأعمال والتعافي", icon: "🔄",
      videos: [{ id: "l3WLRhQlv8Y", title: "Business Continuity" }, { id: "Cd2-tuN4M8g", title: "Disaster Recovery" }],
      content: [
        { type: "intro", title: "Welcome to Lab 7", text: "Ensure operations continue during disasters." },
        { type: "concept", title: "BCP vs DRP", text: "Understanding the difference:", points: ["BCP - Keep business running", "DRP - Restore IT systems", "BCP is broader", "DRP is IT-focused", "Both essential"] },
        { type: "concept", title: "Key Metrics", text: "Recovery measurements:", points: ["RTO - Maximum downtime allowed", "RPO - Maximum data loss allowed", "Lower = Higher cost", "Guide technology decisions"] },
        { type: "concept", title: "Recovery Sites", text: "Options for recovery:", points: ["Hot Site - Immediate failover", "Warm Site - Hours to activate", "Cold Site - Days to activate", "Cloud Recovery - Virtual infra"] },
        { type: "practice", title: "🔬 Practice", tasks: ["Identify 5 critical university processes", "Set RTO/RPO for registration system", "List 5 potential campus disasters", "Compare hot/warm/cold sites"] }
      ],
      exercises: [
        { q: "RTO stands for:", options: ["Recovery Time Objective", "Return To Operations", "Recovery Test", "Risk Treatment"], correct: 0 },
        { q: "RPO measures:", options: ["Downtime", "Data loss allowed", "Cost", "Test frequency"], correct: 1 },
        { q: "Hot site is:", options: ["Cheapest", "Fully equipped", "Empty", "Cloud only"], correct: 1 },
        { q: "BIA identifies:", options: ["Viruses", "Critical functions", "Passwords", "Keys"], correct: 1 },
        { q: "Plans tested:", options: ["Never", "Once", "Regularly", "After disasters"], correct: 2 }
      ]
    },
    8: {
      title: "Compliance & Legal Requirements", titleAr: "الامتثال والمتطلبات القانونية", icon: "⚖️",
      videos: [{ id: "L0FBiwSuACk", title: "Compliance Overview" }, { id: "WTmVCvPALfM", title: "GDPR Explained" }],
      content: [
        { type: "intro", title: "Welcome to Lab 8", text: "Understand legal requirements for security." },
        { type: "concept", title: "Why Compliance?", text: "Meeting requirements:", points: ["Avoid penalties", "Protect trust", "Demonstrate diligence", "Enable business", "Improve security"] },
        { type: "concept", title: "Key Regulations", text: "Important frameworks:", points: ["🇪🇺 GDPR - EU data protection", "🏥 HIPAA - US healthcare", "💳 PCI DSS - Payment cards", "🔒 ISO 27001 - Security management", "🇸🇦 PDPL - Saudi data protection"] },
        { type: "concept", title: "GDPR Requirements", text: "Key requirements:", points: ["Lawful processing basis", "Data subject rights", "72-hour breach notification", "Privacy by design", "DPO requirement", "Fines up to €20M/4%"] },
        { type: "practice", title: "🔬 Practice", tasks: ["Research regulations for Saudi universities", "List 5 GDPR data subject rights", "Create a compliance checklist", "Draft breach notification template"] }
      ],
      exercises: [
        { q: "GDPR applies to:", options: ["Only EU", "Any processing EU data", "Only US", "Only tech"], correct: 1 },
        { q: "GDPR breach deadline:", options: ["24 hours", "72 hours", "1 week", "1 month"], correct: 1 },
        { q: "PCI DSS protects:", options: ["Health data", "Payment cards", "Email", "Social media"], correct: 1 },
        { q: "Saudi PDPL enforced by:", options: ["CITC", "SDAIA", "SAMA", "MOI"], correct: 1 },
        { q: "ISO 27001 is:", options: ["Law", "Standard", "Software", "Virus"], correct: 1 }
      ]
    },
    9: {
      title: "Security Awareness & Training", titleAr: "الوعي الأمني والتدريب", icon: "🎓",
      videos: [{ id: "SDirhAKIBXA", title: "Awareness Programs" }, { id: "PWVN3Rq4gzw", title: "Security Culture" }],
      content: [
        { type: "intro", title: "Welcome to Lab 9", text: "Build awareness programs to reduce human risks." },
        { type: "concept", title: "Why Awareness?", text: "Humans are the weakest link:", points: ["90%+ breaches involve humans", "Technical controls insufficient", "Phishing targets people", "Awareness reduces risk", "Creates security culture"] },
        { type: "concept", title: "Key Topics", text: "Essential training content:", points: ["Password security", "Phishing recognition", "Safe internet/email", "Physical security", "Mobile security", "Data handling", "Incident reporting"] },
        { type: "concept", title: "Training Methods", text: "Different approaches:", points: ["📧 Online Modules", "👨‍🏫 Classroom", "🎮 Gamification", "📱 Simulations", "📹 Videos", "📰 Newsletters"] },
        { type: "practice", title: "🔬 Practice", tasks: ["Design 5-topic curriculum", "Create training phishing example", "Write 10 newsletter tips", "Design success metrics", "Create security poster"] }
      ],
      exercises: [
        { q: "Most breaches involve:", options: ["Only tech", "Human error", "Natural disasters", "Hardware"], correct: 1 },
        { q: "Phishing simulations:", options: ["Install malware", "Test/train employees", "Hack competitors", "Bypass firewalls"], correct: 1 },
        { q: "Awareness should be:", options: ["One-time", "Ongoing", "Optional", "IT only"], correct: 1 },
        { q: "Gamification means:", options: ["Playing at work", "Interactive learning", "Gambling", "Video games"], correct: 1 },
        { q: "Effectiveness measured by:", options: ["Cost only", "Multiple metrics", "Attendance", "Length"], correct: 1 }
      ]
    },
    10: {
      title: "Policy Implementation & Review", titleAr: "تنفيذ ومراجعة السياسات", icon: "✅",
      videos: [{ id: "CivG_2UqKMg", title: "Implementing Policies" }, { id: "4Ajj0MXTRNQ", title: "Policy Review" }],
      content: [
        { type: "intro", title: "Welcome to Lab 10", text: "Learn to implement and review security policies." },
        { type: "concept", title: "Implementation Steps", text: "Rolling out policies:", points: ["1. Get management approval", "2. Communicate to all", "3. Provide training", "4. Deploy technology", "5. Establish enforcement", "6. Monitor compliance"] },
        { type: "concept", title: "Getting Buy-in", text: "Securing support:", points: ["Present business case", "Show compliance needs", "Demonstrate ROI", "Align with business goals", "Get written approval"] },
        { type: "concept", title: "Enforcement", text: "Ensuring compliance:", points: ["Clear consequences", "Consistent application", "Progressive discipline", "Document violations", "Balance with education"] },
        { type: "concept", title: "Review Process", text: "Keeping policies current:", points: ["Annual reviews minimum", "After incidents", "When regulations change", "Gather feedback", "Update and version control"] },
        { type: "practice", title: "🔬 Practice", tasks: ["Create implementation timeline", "Draft policy announcement email", "Design enforcement procedure", "Create review checklist", "Develop 5 effectiveness metrics"] }
      ],
      exercises: [
        { q: "First implementation step:", options: ["Training", "Management approval", "Enforcement", "Review"], correct: 1 },
        { q: "Review frequency:", options: ["Never", "At least annually", "Once only", "After breaches"], correct: 1 },
        { q: "Enforcement should be:", options: ["Random", "Consistent", "Some only", "Optional"], correct: 1 },
        { q: "Version control helps:", options: ["Delete", "Track changes", "Hide", "Avoid reviews"], correct: 1 },
        { q: "Improvement requires:", options: ["Ignoring feedback", "Learning from incidents", "Never changing", "Hiding problems"], correct: 1 }
      ]
    }
  };

  const lab = labData[labNum];
  if (!lab) return <div className="min-h-screen bg-slate-900 flex items-center justify-center"><div className="text-center text-white"><p>Lab {labNum} coming soon!</p><button onClick={() => onNavigate('home')} className="mt-4 px-6 py-2 bg-rose-600 rounded-lg">Back</button></div></div>;

  const totalSteps = lab.content.length + 2;
  const handleAnswer = (qi, ai) => { if (!submitted) setAnswers({...answers, [qi]: ai}); };
  const handleSubmit = () => { let c = 0; lab.exercises.forEach((e, i) => { if (answers[i] === e.correct) c++; }); const s = Math.round((c / lab.exercises.length) * 100); setScore(s); setSubmitted(true); onExerciseComplete(labNum, s); };

  if (showExercise) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-rose-900/30 to-slate-900 text-white p-4">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold text-center mb-6">Lab {labNum} Exercise</h2>
          {!submitted ? (
            <div className="space-y-6">
              {lab.exercises.map((ex, i) => (
                <div key={i} className="bg-slate-700/30 rounded-xl p-4">
                  <p className="font-semibold mb-3">{i+1}. {ex.q}</p>
                  <div className="space-y-2">{ex.options.map((opt, j) => (
                    <button key={j} onClick={() => handleAnswer(i, j)} className={`w-full text-left px-4 py-2 rounded-lg ${answers[i] === j ? 'bg-rose-600' : 'bg-slate-800 hover:bg-slate-700'}`}>{String.fromCharCode(65+j)}. {opt}</button>
                  ))}</div>
                </div>
              ))}
              <button onClick={handleSubmit} disabled={Object.keys(answers).length < 5} className="w-full py-3 bg-emerald-600 rounded-xl font-bold disabled:opacity-50">Submit</button>
            </div>
          ) : (
            <div className="text-center">
              <div className={`p-8 rounded-2xl mb-6 ${score >= 60 ? 'bg-emerald-900/30' : 'bg-red-900/30'}`}>
                <p className="text-5xl mb-2">{score >= 60 ? '🎉' : '😔'}</p>
                <p className="text-4xl font-bold">{score}%</p>
              </div>
              <div className="space-y-3 mb-6 text-left">{lab.exercises.map((ex, i) => (
                <div key={i} className={`p-3 rounded-lg ${answers[i] === ex.correct ? 'bg-emerald-900/30' : 'bg-red-900/30'}`}>
                  <p>{i+1}. {ex.q}</p>
                  <p className="text-sm">{answers[i] === ex.correct ? '✓ Correct' : `✗ Answer: ${ex.options[ex.correct]}`}</p>
                </div>
              ))}</div>
              <button onClick={() => onNavigate('home')} className="px-6 py-3 bg-rose-600 rounded-xl">Back to Course</button>
            </div>
          )}
        </div>
      </div>
    );
  }

  const renderContent = () => {
    if (currentStep === lab.content.length) {
      return (<div className="p-6"><h2 className="text-2xl font-bold text-center mb-6">Video Tutorials</h2><div className="space-y-6 max-w-3xl mx-auto">{lab.videos.map((v, i) => (<div key={i} className="bg-slate-700/30 rounded-xl overflow-hidden"><div className="aspect-video"><iframe src={`https://www.youtube.com/embed/${v.id}`} title={v.title} className="w-full h-full" allowFullScreen></iframe></div><p className="p-3 font-semibold">{v.title}</p></div>))}</div></div>);
    }
    if (currentStep === lab.content.length + 1) {
      return (<div className="p-6 text-center"><p className="text-5xl mb-4">✅</p><h2 className="text-2xl font-bold mb-2">Lab Complete!</h2><button onClick={() => setShowExercise(true)} className="px-8 py-4 bg-emerald-600 rounded-xl font-bold text-lg">Start Exercise</button></div>);
    }
    const c = lab.content[currentStep];
    return (
      <div className="p-6 max-w-4xl mx-auto">
        <div className="text-center mb-6">
          <span className="px-3 py-1 bg-rose-600/30 rounded-full text-rose-300 text-sm">{c.type === 'practice' ? '🔬 Practice' : '📖 Concept'}</span>
          <h2 className="text-2xl font-bold mt-4">{c.title}</h2>
        </div>
        {c.text && <div className="bg-slate-700/30 rounded-xl p-6 mb-6"><p>{c.text}</p></div>}
        {c.points && <div className="bg-slate-700/30 rounded-xl p-6 mb-6">{c.points.map((p, i) => <p key={i} className="mb-2">• {p}</p>)}</div>}
        {c.details && <div className="bg-slate-700/30 rounded-xl p-6 mb-6">{c.details.map((d, i) => <p key={i} className="mb-2">→ {d}</p>)}</div>}
        {c.tasks && <div className="bg-rose-900/20 rounded-xl p-6 border border-rose-500/30"><h3 className="text-rose-400 font-bold mb-3">Tasks:</h3>{c.tasks.map((t, i) => <p key={i} className="mb-1">→ {t}</p>)}</div>}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-rose-900/30 to-slate-900 text-white flex flex-col">
      <header className="bg-slate-800/80 border-b border-slate-700 p-4 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={() => onNavigate('home')} className="px-3 py-2 bg-slate-700 rounded-lg">← Back</button>
            <div><h1 className="font-bold">Lab {labNum}: {lab.title}</h1><p className="text-xs text-rose-300/70 font-arabic">{lab.titleAr}</p></div>
          </div>
          <span className="text-3xl">{lab.icon}</span>
        </div>
      </header>
      <div className="bg-slate-800/50 border-b border-slate-700 px-4 py-2">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-between text-xs text-slate-400 mb-1"><span>Step {currentStep + 1} / {totalSteps}</span><span>{Math.round(((currentStep+1)/totalSteps)*100)}%</span></div>
          <div className="h-2 bg-slate-700 rounded-full overflow-hidden"><div className="h-full bg-rose-500 transition-all" style={{width: `${((currentStep+1)/totalSteps)*100}%`}}></div></div>
        </div>
      </div>
      <div className="flex-1">{renderContent()}</div>
      <div className="bg-slate-800/80 border-t border-slate-700 p-4 sticky bottom-0">
        <div className="max-w-6xl mx-auto flex justify-between">
          <button onClick={() => setCurrentStep(Math.max(0, currentStep-1))} disabled={currentStep === 0} className={`px-6 py-2 rounded-lg ${currentStep === 0 ? 'bg-slate-700 text-slate-500' : 'bg-slate-700 hover:bg-slate-600'}`}>← Previous</button>
          {currentStep < totalSteps - 1 ? (<button onClick={() => setCurrentStep(currentStep+1)} className="px-6 py-2 bg-rose-600 hover:bg-rose-500 rounded-lg">Next →</button>) : (<button onClick={() => setShowExercise(true)} className="px-6 py-2 bg-emerald-600 hover:bg-emerald-500 rounded-lg">Take Exercise</button>)}
        </div>
      </div>
    </div>
  );
};

export default LabLesson;

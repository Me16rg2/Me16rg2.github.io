"use strict";
document.addEventListener("DOMContentLoaded", () => {
  let arabic = false;
  const translations = {
    role: ["Cybersecurity Enthusiast | Penetration Testing", "مهتم بالأمن السيبراني | اختبار الاختراق"],
    location: ["Karbala, Iraq", "كربلاء، العراق"],
    download: ["Download CV / PDF", "تحميل السيرة الذاتية PDF"],
    home: ["Back to Website", "العودة إلى الموقع"],
    aboutTitle: ["Professional Profile", "النبذة المهنية"],
    aboutText: [
      "Cybersecurity enthusiast with a strong interest in penetration testing, network security, Linux systems and web development. Interested in practical security labs, ethical hacking methodologies and continuous technical development. Focused on building knowledge and developing secure digital solutions.",
      "مهتم بالأمن السيبراني مع اهتمام خاص باختبار الاختراق وأمن الشبكات وأنظمة لينكس وتطوير الويب. أسعى إلى تطوير مهاراتي من خلال المختبرات الأمنية والتطبيقات العملية ومنهجيات الاختبار الأخلاقي، مع التركيز على بناء المعرفة وتطوير الحلول الرقمية الآمنة."
    ],
    skillsTitle: ["Technical Skills", "المهارات التقنية"],
    projectsTitle: ["Practical Projects", "المشاريع العملية"],
    educationTitle: ["Education", "التعليم"],
    interestsTitle: ["Professional Interests", "الاهتمامات المهنية"],
    contactTitle: ["Contact Information", "معلومات التواصل"],
    social: ["LinkedIn: Add your profile link", "LinkedIn: أضف رابط حسابك"]
  };
  const lists = {
    skills: [
      ["Cybersecurity Fundamentals", "Penetration Testing Fundamentals", "Kali Linux and Linux Command Line", "Computer Networks and Routing", "Network Security Fundamentals", "HTML, CSS and JavaScript", "Python and C++ Fundamentals", "Cisco Packet Tracer", "Ethical Hacking Practical Labs"],
      ["أساسيات الأمن السيبراني", "أساسيات اختبار الاختراق", "Kali Linux وأنظمة Linux", "شبكات الحاسوب والتوجيه", "أساسيات أمن الشبكات", "HTML وCSS وJavaScript", "أساسيات Python وC++", "Cisco Packet Tracer", "مختبرات الاختراق الأخلاقي"]
    ],
    projects: [
      ["Personal Portfolio Website using GitHub Pages", "Computer Networking Labs using Cisco Packet Tracer", "Cybersecurity Learning and Practical Exercises", "Linux and Kali Linux Practice Environments"],
      ["تصميم موقع شخصي باستخدام GitHub Pages", "مختبرات شبكات باستخدام Cisco Packet Tracer", "تمارين وتطبيقات عملية في الأمن السيبراني", "بيئات تدريب Linux وKali Linux"]
    ],
    interests: [
      ["Penetration Testing", "Security Operations Center (SOC)", "Network Security", "Web Application Security", "Ethical Hacking"],
      ["اختبار الاختراق", "مركز العمليات الأمنية SOC", "أمن الشبكات", "أمن تطبيقات الويب", "الاختراق الأخلاقي"]
    ]
  };
  function setList(id, items) {
    const list = document.getElementById(id);
    if (!list) return;
    const fragment = document.createDocumentFragment();
    items.forEach(value => {
      const item = document.createElement("li");
      item.textContent = value;
      fragment.appendChild(item);
    });
    list.replaceChildren(fragment);
  }
  function changeLang() {
    arabic = !arabic;
    document.body.classList.toggle("ar", arabic);
    document.documentElement.lang = arabic ? "ar" : "en";
    document.documentElement.dir = arabic ? "rtl" : "ltr";
    Object.entries(translations).forEach(([id, values]) => {
      const element = document.getElementById(id);
      if (element) element.textContent = values[arabic ? 1 : 0];
    });
    const education = document.getElementById("educationText");
    if (education) {
      education.textContent = arabic
        ? "الجامعة: جامعة الزهراوي\nالقسم: CSE\nمجال الاهتمام: اختبار الاختراق"
        : "University: Al-Zahrawi University\nDepartment: CSE\nField of Interest: Penetration Testing";
    }
    Object.entries(lists).forEach(([id, values]) => setList(id, values[arabic ? 1 : 0]));
    const toggle = document.getElementById("languageToggle");
    if (toggle) toggle.textContent = arabic ? "EN" : "عربي";
  }
  document.getElementById("languageToggle")?.addEventListener("click", changeLang);
  document.getElementById("download")?.addEventListener("click", () => window.print());
});

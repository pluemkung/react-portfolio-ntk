export const PERSONAL_INFO = {
  name: 'Natthakit Moonwong', // เพิ่มนามสกุลให้ครบตามรูปโปรไฟล์ครับ
  title: 'Creative Technologist',
  email: 'natthakit@email.com',
  location: 'Thailand',
  tagline: 'Building clean & modern web experiences',
  resume: '/resume.pdf', 
  transcript: '/transcript.pdf', // ปรับ path ให้ถูกต้อง (ลบ public/ ออกถ้าอยู่ในโฟลเดอร์ public)
  // ปรับ path ให้ถูกต้อง (ลบ public/ ออกถ้าอยู่ในโฟลเดอร์ public)
  bio: [
    'สนในในด้านการสร้างเทคโนโลยีทุกรูปแบบตั้งแต่ฮาร์ดแวร์ อิเล็กทรอนิกส์ ไปจนถึงเว็บแอปและซอฟต์แวร์',
    'ชอบทดลอง เรียนรู้ และเปลี่ยนไอเดียให้กลายเป็นของจริง',
    'หลงใหลในการสร้างสรรค์ประสบการณ์ UI/UX ที่ลื่นไหลและทันสมัย'
  ]
}

export const SOCIAL_LINKS = {
    github: 'https://github.com/yourusername',
    linkedin: 'https://linkedin.com/in/yourusername',
    twitter: '',
    dribble: ''
};

// สถิติหน้า Hero (ที่วางบนพื้นขาว)
export const STATS = [
    { label: 'Internship', value: '1+' },
    { label: 'Projects', value: '2' },
];

// สถิติในหน้า About (Section My Journey)
export const ABOUT_STATS = [
    { label: 'Clients Satisfaction' , value:'100%'}, // ปรับชื่อให้ดูโปรขึ้นตามรูป Trophy ที่เราคุยกัน
    { label: 'Code Commits' , value:'2.5k+'},
    { label: 'GitHub Stars' , value:'500+'}
];

// 🟢 แก้ไขตรงนี้: ลบ Resume หรืออันที่ซ้ำออกให้เหลืออันเดียว
export const NAV_LINKS = [
    // { id: 'about', label: 'About' },
    { id: 'resume', label: 'Resume' }, 
    { id: 'transcript', label: 'Transcript' }, 
    // { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    // { id: 'services', label: 'Services' },
    // { id: 'contact' , label: 'Contact' }
];
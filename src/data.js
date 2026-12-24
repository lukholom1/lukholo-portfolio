export const EMAIL = 'lukholo.m@icloud.com'
export const LINKEDIN = 'https://www.linkedin.com/in/lukholo-mabuto-only'
export const GITHUB = 'https://github.com/lukholom1'

export const projects = [
  {
    name: 'Hosted OpsAssist', repo: 'Hosted_OpsAssist', lang: 'TypeScript', updated: 'Aug 21',
    text: 'Automatic ticket sorting system, built as part of the CAPACITI programme. AI reads each request, sends it to HR, IT, Finance or Operations and gives it a priority.',
  },
  {
    name: 'Rollcall', repo: 'rollcall-app', lang: 'JavaScript', updated: 'Aug 21',
    text: 'An app for taking roll call.',
  },
  {
    name: 'Ride booking', repo: 'ride-booking-app', lang: 'JavaScript', updated: 'Aug 19', private: true,
    text: 'An Uber look-alike, built for practice.',
  },
  {
    name: 'Tourist guide', repo: 'tourist-guide', lang: 'JavaScript', updated: 'Aug 16',
    text: 'A tourist guide website setup, built for practice.',
  },
  {
    name: 'Business Analysis', repo: 'Business-Analysis', lang: 'Documentation', updated: 'Jul 29',
    text: 'Final-year Work Integrated Learning. I studied a real laundromat and designed basket tracking, automated pricing, online bookings and operating procedures. Scored 100%.',
  },
]

export const duties = [
  ['Router configuration', 'Setting up and fixing customer routers: WAN, Wi-Fi, DHCP and DNS.'],
  ['Tickets', 'Logging each fault, tracking it and closing it with notes the next person can use.'],
  ['Calls', 'Walking people through a fix in plain language while they are stuck.'],
  ['Email troubleshooting', 'Accounts that will not send, receive or sign in.'],
  ['VoIP', 'Phones that will not register, one-way audio and dropped calls.'],
  ['End-user support', 'Whatever stands between a person and getting their work done.'],
]

export const skills = [
  ['Networking', ['Router configuration', 'MikroTik RouterOS', 'Ubiquiti', 'Cambium', 'TCP/IP', 'DNS', 'DHCP', 'Fibre', 'VoIP']],
  ['Support', ['Ticketing', 'Phone support', 'Email troubleshooting', 'Windows', 'macOS', 'JAMF', 'AnyDesk', 'TeamViewer']],
  ['Software and AI', ['React', 'TypeScript', 'JavaScript', 'Python', 'Java', 'Supabase', 'Cloudflare Workers', 'Prompt engineering']],
  ['Hardware', ['ESP32', 'Arduino', 'Circuit design', 'Sensors', 'PC building', 'CCTV', 'POS systems']],
  ['Business', ['Requirements', 'Process mapping', 'Project management', 'ERP', 'UML']],
  ['Spoken', ['isiXhosa (native)', 'isiZulu (advanced)', 'English (professional)']],
]

export const hops = [
  ['Grade 8', 'A game started it', 'GTA ran on the family PC, but not the way I wanted. I opened the machine up, repasted the CPU and started working out what made computers tick. By Grade 10 I was upgrading RAM and installing graphics cards.'],
  ['High school', 'Satellite dishes and microcontrollers', 'Growing up between Tarkastad and Cradock, I worked on DStv installations, experimented with ESP microcontrollers and designed low-voltage circuits. Computer Applications Technology introduced me to web development and programming.'],
  ['Mar 2023 to May 2024', 'The family business was my first IT department', 'IT Support Assistant at a family general store. I maintained POS systems, troubleshot Windows and Mac computers, looked after connectivity and helped expand a 15-camera CCTV installation.'],
  ['2023 to 2025', 'BIT Business Systems, with distinction', 'IIE Rosebank. Top student in the Faculty of IT at the NMB campus and invited to the Golden Key International Honour Society. 98% in Programming, 91% and 97% in Business Analysis.'],
  ['Jun 2024 to Jan 2025', 'Out in the field', "At Ryan's I worked on DStv and wireless internet equipment: customer premises equipment, cabling, power and antenna alignment."],
  ['Jun to Nov 2025', 'Getting a laundromat off paper', 'My Work Integrated Learning project with a real laundromat in Port Elizabeth, as business analyst and developer. It earned 100%.'],
  ['Jan to Mar 2026', 'Campus Ambassador', 'Represented Rosebank at open days, orientation and registration, helping students in English, isiXhosa and isiZulu.'],
  ['Apr to Sep 2026', 'AI for the support queue', 'CAPACITI YES Programme. Worked with a team on OpsAssist, which classifies and routes incoming requests, using React, TypeScript and Supabase.'],
  ['Sep 2026 to now', 'Technical Support Agent at Axxess', 'Router configurations, tickets, calls, email troubleshooting, VoIP and end-user support.'],
]

export const bench = [
  ['Dishwasher retrofit control board', 'An ESP32-S2 board with relay switching, OLED status display, DS18B20 temperature sensing, pause and resume logic and a hardware safety cut-off.'],
  ['PC builds and upgrades', 'Custom builds, component upgrades and low-voltage circuit design, going since high school.'],
]

export const highlights = [
  'BIT Business Systems, with distinction',
  'Top student, Faculty of ICT, Rosebank Nelson Mandela Bay 2025',
  'Golden Key International Honour Society member',
]

export const organisations = [
  { name: 'Axxess', role: 'Where I work', logo: '/logos/axxess.png' },
  { name: 'CAPACITI', role: 'YES Programme', logo: '/logos/capaciti.png', wordmark: true },
  { name: 'Golden Key', role: 'Honour society', logo: '/logos/golden-key.png' },
]

export const photos = [
  { file: 'graduation.jpg', title: 'Graduation', caption: 'Graduation day. BIT Business Systems, with distinction.', alt: 'Lukholo in cap and gown at his graduation ceremony' },
  { file: 'summit.jpg', title: 'Tech summit', caption: 'At the Nexus Convergence Summit: AI, robotics and innovation.', alt: 'Lukholo standing beside the Nexus summit banner' },
  { file: 'commute.jpg', title: 'CAPACITI days', caption: 'On the way to my work station at CAPACITI.', alt: 'Lukholo taking a mirror photo in a lift' },
]

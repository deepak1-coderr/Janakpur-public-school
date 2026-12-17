// ALL school-specific facts live here. Edit this file to update the whole website.
export const school = {
  name: 'Janakpur Public School', short: 'JPS', tagline: 'The School of Your Dreams',
  est: '2065 BS',
  address: 'Bishwakarma Chowk, Anandnagar, Janakpurdham-4',
  phones: ['9827625112', '9819888500'],
  whatsapp: '9779827625112', // change the WhatsApp number here
  email: 'janakpurpublic500@gmail.com',
  youtube: 'https://www.youtube.com/@janakpurpublicschooljps3886',
  facebook: 'https://www.facebook.com/Janakpurpublicschool/',
  // Official Google Maps location supplied by the school project
  mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3600.862328118863!2d85.9243316!3d26.720750799999994!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39ec3fefffffffff%3A0x2bf3982a68b0c3f9!2sJanakpur%20Public%20School(JPS)!5e1!3m2!1sen!2snp!4v1797403371849!5m2!1sen!2snp',
  mapLink: 'https://maps.google.com/?cid=3167042270884054009',
  officeHours: 'To be confirmed by the school',
  grades: 'Play Group (PG) to Class 10',
  gradesShort: 'PG – Class 10+',
  plusTwo: 'Expanding Towards Higher Secondary Education – Classes 11 & 12 Coming Soon.',
  principalName: 'Er. Basant Raj Sah',
  principalMessage: [
    'At Janakpur Public School, we believe that education is not limited to academic achievements; it is also about building character, discipline and responsibility. Our aim is to create an environment where every student is encouraged to learn, think independently and develop confidence.',
    'We place great importance on discipline, punctuality, dedication and respect. These values form the foundation of a successful educational journey. Through the collective efforts of our teachers, students and parents, we strive to maintain high academic standards and nurture responsible individuals.',
    'As education continues to evolve, we are committed to embracing new opportunities, improving our learning environment and preparing our students for future challenges.',
    'I encourage every student to remain focused, work sincerely and pursue excellence with determination. Together, let us continue building a school community based on knowledge, values and achievement.',
  ],
}
export const wa = (text = 'Namaste, I would like to enquire about Janakpur Public School.') =>
  `https://wa.me/${school.whatsapp}?text=${encodeURIComponent(text)}`

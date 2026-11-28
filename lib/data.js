// lib/data.js

const slugify = (text) =>
  text
    .toLowerCase()
    .replace(/ /g, "-")
    .replace(/[^\w-]+/g, "");

export const states = [
  { name: "Punjab", slug: "punjab", description: "Home to fierce revolutionaries who challenged the British Empire with unmatched courage." },
  { name: "West Bengal", slug: "west-bengal", description: "The intellectual and revolutionary hub of the early independence movement." },
  { name: "Tamil Nadu", slug: "tamil-nadu", description: "A region of early resistance, economic boycotts, and prominent moderate leaders." },
  { name: "Andhra Pradesh", slug: "andhra-pradesh", description: "Known for tribal uprisings and militant resistance against colonial rule." },
  { name: "Maharashtra", slug: "maharashtra", description: "The birthplace of assertive nationalism and the demand for 'Swaraj'." },
  { name: "Gujarat", slug: "gujarat", description: "The land of Mahatma Gandhi and the epicenter of the non-violent mass movements." },
  { name: "Uttar Pradesh", slug: "uttar-pradesh", description: "A crucial battleground for the 1857 revolt and the heartland of the Congress movement." },
  { name: "Bihar", slug: "bihar", description: "A state of fierce tribal rebellions and powerful grassroots leadership." },
  { name: "Karnataka", slug: "karnataka", description: "Home to warrior queens and leaders who fought the British decades before 1857." },
  { name: "Odisha", slug: "odisha", description: "A region of enduring tribal resistance and young martyrs against colonial oppression." },
  { name: "Kerala", slug: "kerala", description: "A land of early anti-colonial proclamations, social reform movements, and guerrilla resistance." },
  { name: "Rajasthan", slug: "rajasthan", description: "Home to revolutionary poets and organized peasant movements against feudal and British exploitation." },
  { name: "Madhya Pradesh", slug: "madhya-pradesh", description: "A strategic center of guerrilla warfare in 1857 and fearless tribal uprisings." },
  { name: "Haryana", slug: "haryana", description: "A key battleground during the 1857 uprising and a stronghold of nationalist mobilization." },
  { name: "Himachal Pradesh", slug: "himachal-pradesh", description: "Witnessed courageous Praja Mandal movements against princely and colonial autocracy." },
  { name: "Uttarakhand", slug: "uttarakhand", description: "Land of principled soldiers and Congress leaders who defied colonial orders." },
  { name: "Jharkhand", slug: "jharkhand", description: "The cradle of historic tribal rebellions like the Santhal Hul and Birsa Munda's Ulgulan." },
  { name: "Chhattisgarh", slug: "chhattisgarh", description: "Known for heroic tribal resistance and early rebellions led by local zamindars." },
  { name: "Assam", slug: "assam", description: "A region of courageous youth martyrs and steadfast resistance in the Northeast." },
  { name: "Manipur", slug: "manipur", description: "Fought fierce wars against British annexation and birthed legendary spiritual-political leaders." },
  { name: "Meghalaya", slug: "meghalaya", description: "Home to Khasi, Garo, and Jaintia chiefs who waged early wars against British intrusion." },
  { name: "Nagaland", slug: "nagaland", description: "Witnessed indigenous socio-religious resistance movements against colonial rule." },
  { name: "Mizoram", slug: "mizoram", description: "Led by brave Mizo chiefs and warriors who resisted British taxation and forced labor." },
  { name: "Arunachal Pradesh", slug: "arunachal-pradesh", description: "Home to Adi tribal leaders who fiercely defended their territory against British expeditions." },
  { name: "Tripura", slug: "tripura", description: "Marked by tribal uprisings against feudal and colonial exploitation." },
  { name: "Sikkim", slug: "sikkim", description: "Witnessed grassroots democratic movements for reform and integration with India." },
  { name: "Telangana", slug: "telangana", description: "Known for heroic tribal and peasant struggles against feudalism and colonial-backed rule." },
  { name: "Goa", slug: "goa", description: "Fought a long, determined struggle for liberation from Portuguese colonial rule." },
  { name: "Delhi", slug: "delhi", description: "The symbolic center of the 1857 uprising and a major hub for underground Quit India activists." },
  { name: "Jammu and Kashmir", slug: "jammu-and-kashmir", description: "A region of popular movements against autocracy and heroic defense during 1947." },
  { name: "Andaman and Nicobar Islands", slug: "andaman-and-nicobar-islands", description: "Site of the infamous Cellular Jail and local resistance against wartime occupation." },
  { name: "Puducherry", slug: "puducherry", description: "A sanctuary for exiled revolutionaries and the center of the anti-French liberation struggle." },
  { name: "Dadra and Nagar Haveli and Daman and Diu", slug: "dadra-and-nagar-haveli-and-daman-and-diu", description: "Liberated from Portuguese rule through determined nationalist action." },
  { name: "Lakshadweep", slug: "lakshadweep", description: "Islanders participated in peaceful resistance against colonial administrative policies." }
];

export const fighters = [
  // Punjab
  {
    id: 1,
    name: "Bhagat Singh",
    slug: slugify("Bhagat Singh"),
    state: "punjab",
    birth: "1907",
    death: "1931",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Bhagat_Singh_1929.jpg?width=600",
    shortBio: "A charismatic revolutionary who became a martyr at age 23.",
    fullBio: "Bhagat Singh was a prominent Indian revolutionary who participated in the Saunders assassination and later threw non-lethal smoke bombs in the Central Legislative Assembly to protest oppressive laws. His intellectual writings and willingness to face the gallows with a smile made him an enduring folk hero across India.",
    tags: ["Revolutionary", "Martyr", "HSRA"],
    quote: "They may kill me, but they cannot kill my ideas. They can crush my body, but they will not be able to crush my spirit.",
    keyEvents: [
      { year: "1926", title: "Founded Naujawan Bharat Sabha", detail: "Organized youth across Punjab to foster revolutionary and secular ideals." },
      { year: "1929", title: "Central Legislative Assembly", detail: "Threw smoke bombs and pamphlets to 'make the deaf hear' against the Public Safety Bill." },
      { year: "1931", title: "Martyrdom at Lahore", detail: "Executed alongside Rajguru and Sukhdev on March 23, 1931." }
    ],
    books: [
      { title: "Why I Am an Atheist and Other Works", author: "Bhagat Singh", type: "Writings", link: "https://www.goodreads.com/search?q=Why+I+Am+an+Atheist+Bhagat+Singh" },
      { title: "The Jail Notebook and Other Writings", author: "Bhagat Singh (Edited by Chaman Lal)", type: "Prison Diary", link: "https://www.goodreads.com/search?q=The+Jail+Notebook+Bhagat+Singh" }
    ]
  },
  {
    id: 2,
    name: "Udham Singh",
    slug: slugify("Udham Singh"),
    state: "punjab",
    birth: "1899",
    death: "1940",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Udham_Singh.jpg?width=600",
    shortBio: "Avenged the Jallianwala Bagh massacre by assassinating Michael O'Dwyer.",
    fullBio: "Udham Singh was a revolutionary belonging to the Ghadar Party. He is best known for assassinating Michael O'Dwyer, the former lieutenant governor of Punjab, at Caxton Hall in London in 1940 to avenge the 1919 Jallianwala Bagh massacre.",
    tags: ["Revolutionary", "Ghadar Party", "Martyr"]
  },
  {
    id: 21,
    name: "Lala Lajpat Rai",
    slug: slugify("Lala Lajpat Rai"),
    state: "punjab",
    birth: "1865",
    death: "1928",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Lala_Lajpat_Rai.jpg?width=600",
    shortBio: "Known as 'Punjab Kesari', a key pillar of the Lal-Bal-Pal triumvirate.",
    fullBio: "Lala Lajpat Rai was a prominent nationalist leader who played a pivotal role in the Indian Independence movement. He suffered fatal injuries during a police lathi-charge while leading a peaceful protest against the Simon Commission in Lahore.",
    tags: ["Extremist", "Congress", "Punjab Kesari"]
  },

  // West Bengal
  {
    id: 3,
    name: "Subhas Chandra Bose",
    slug: slugify("Subhas Chandra Bose"),
    state: "west-bengal",
    birth: "1897",
    death: "1945",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Subhas_Chandra_Bose_NRB.jpg?width=600",
    shortBio: "Formed the Indian National Army to fight the British militarily.",
    fullBio: "Affectionately called 'Netaji', Subhas Chandra Bose was a formidable leader who broke away from the mainstream Congress to form the Forward Bloc. He reorganized the Azad Hind Fauj (INA) in Southeast Asia to wage an armed campaign for India's liberation.",
    tags: ["INA", "Military Leader", "Forward Bloc"],
    quote: "Give me blood, and I shall give you freedom!",
    books: [
      { title: "The Indian Struggle (1920–1942)", author: "Subhas Chandra Bose", type: "Autobiographical History", link: "https://www.goodreads.com/search?q=The+Indian+Struggle+Subhas+Chandra+Bose" },
      { title: "His Majesty's Opponent", author: "Sugata Bose", type: "Biography", link: "https://www.goodreads.com/search?q=His+Majesty%27s+Opponent+Sugata+Bose" }
    ]
  },
  {
    id: 4,
    name: "Khudiram Bose",
    slug: slugify("Khudiram Bose"),
    state: "west-bengal",
    birth: "1889",
    death: "1908",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Khudiram_Bose.jpg?width=600",
    shortBio: "One of the youngest revolutionaries to be hanged by the British.",
    fullBio: "Khudiram Bose was a Bengali revolutionary who was one of the youngest martyrs of the Indian Independence movement. He was executed for his involvement in the Muzaffarpur conspiracy case at the age of 18.",
    tags: ["Revolutionary", "Martyr", "Jugantar"]
  },
  {
    id: 22,
    name: "Surya Sen",
    slug: slugify("Surya Sen"),
    state: "west-bengal",
    birth: "1894",
    death: "1934",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Surya_Sen.jpg?width=600",
    shortBio: "Mastermind behind the famous 1930 Chittagong Armoury Raid.",
    fullBio: "Affectionately called 'Masterda', Surya Sen was a schoolteacher turned revolutionary who led the Indian Republican Army in the daring Chittagong armoury raid against British forces in 1930.",
    tags: ["Revolutionary", "Masterda", "Martyr"]
  },

  // Tamil Nadu
  {
    id: 5,
    name: "Velu Nachiyar",
    slug: slugify("Velu Nachiyar"),
    state: "tamil-nadu",
    birth: "1730",
    death: "1796",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Velu_Nachiyar.jpg?width=600",
    shortBio: "The first Indian queen to fight against the British East India Company.",
    fullBio: "Velu Nachiyar was the queen of the Sivaganga estate. Long before the 1857 revolt, she waged war against the British East India Company in the 1780s, successfully reclaiming her kingdom.",
    tags: ["Queen", "Early Resistance", "Tamil Nadu"]
  },
  {
    id: 6,
    name: "V.O. Chidambaram Pillai",
    slug: slugify("V.O. Chidambaram Pillai"),
    state: "tamil-nadu",
    birth: "1872",
    death: "1936",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/V._O._Chidambaram_Pillai.jpg?width=600",
    shortBio: "Founded the first Indian-owned shipping company to break the British monopoly.",
    fullBio: "Known as 'Kappalottiya Tamilian' (The Tamilian who sailed ships), V.O. Chidambaram Pillai launched the Swadeshi Steam Navigation Company to compete directly with the British shipping monopoly.",
    tags: ["Swadeshi", "Economic Resistance", "Moderate"]
  },
  {
    id: 23,
    name: "Subramania Bharati",
    slug: slugify("Subramania Bharati"),
    state: "tamil-nadu",
    birth: "1882",
    death: "1921",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Subramania_Bharati.jpg?width=600",
    shortBio: "Revolutionary poet whose patriotic songs ignited nationalist fervor.",
    fullBio: "Subramania Bharati was a Tamil writer, poet, journalist, and independence activist. Known as 'Mahakavi Bharati', his fiery poetry and writings inspired masses across South India to join the freedom struggle.",
    tags: ["Poet", "Writer", "Nationalist"]
  },

  // Andhra Pradesh
  {
    id: 7,
    name: "Alluri Sitharama Raju",
    slug: slugify("Alluri Sitharama Raju"),
    state: "andhra-pradesh",
    birth: "1897",
    death: "1924",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Alluri_Sitharama_Raju.jpg?width=600",
    shortBio: "Led the Rampa Rebellion against the British Madras Presidency.",
    fullBio: "Known as 'Manyam Veerudu' (Hero of the Jungle), Alluri Sitharama Raju led the tribal people in the Rampa Rebellion of 1922. He fought against restrictive British forest laws using guerrilla warfare tactics.",
    tags: ["Tribal Leader", "Guerrilla Warfare", "Rampa Rebellion"]
  },
  {
    id: 8,
    name: "Tanguturi Prakasam",
    slug: slugify("Tanguturi Prakasam"),
    state: "andhra-pradesh",
    birth: "1872",
    death: "1957",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Tanguturi_Prakasam.jpg?width=600",
    shortBio: "A prominent leader of the Indian National Congress in the Madras Presidency.",
    fullBio: "Tanguturi Prakasam was a prominent Indian politician and the first Chief Minister of Andhra Pradesh. Known as 'Andhra Kesari', he famously bared his chest to British police guns during the Simon Commission protests.",
    tags: ["Congress", "Non-Cooperation", "Politician"]
  },
  {
    id: 24,
    name: "Pingali Venkayya",
    slug: slugify("Pingali Venkayya"),
    state: "andhra-pradesh",
    birth: "1876",
    death: "1963",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Pingali_Venkayya.jpg?width=600",
    shortBio: "Freedom fighter and designer of the flag that inspired India's National Flag.",
    fullBio: "Pingali Venkayya was an ardent Gandhian and freedom fighter from Andhra Pradesh who designed the Swaraj flag presented to Mahatma Gandhi in 1921, forming the basis of the modern Indian Tricolour.",
    tags: ["Gandhian", "National Flag", "Activist"]
  },

  // Maharashtra
  {
    id: 9,
    name: "Bal Gangadhar Tilak",
    slug: slugify("Bal Gangadhar Tilak"),
    state: "maharashtra",
    birth: "1856",
    death: "1920",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Lokmanya_Tilak.jpg?width=600",
    shortBio: "The first leader of the Indian Independence movement who demanded 'Swaraj'.",
    fullBio: "Bal Gangadhar Tilak was an Indian nationalist, teacher, and independence activist. Revered as 'Lokmanya', he transformed the freedom struggle into a mass movement and famously declared, 'Swaraj is my birthright and I shall have it!'",
    tags: ["Extremist", "Congress", "Swaraj"],
    quote: "Swaraj is my birthright and I shall have it!"
  },
  {
    id: 10,
    name: "Vinayak Damodar Savarkar",
    slug: slugify("Vinayak Damodar Savarkar"),
    state: "maharashtra",
    birth: "1883",
    death: "1966",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Vinayak_Damodar_Savarkar.jpg?width=600",
    shortBio: "A revolutionary who founded Abhinav Bharat and was imprisoned in Cellular Jail.",
    fullBio: "Vinayak Damodar Savarkar was an Indian independence activist, politician, and writer who founded the Abhinav Bharat Society and spent over a decade imprisoned in the Cellular Jail in the Andaman Islands.",
    tags: ["Revolutionary", "Abhinav Bharat", "Writer"]
  },
  {
    id: 25,
    name: "Vasudev Balwant Phadke",
    slug: slugify("Vasudev Balwant Phadke"),
    state: "maharashtra",
    birth: "1845",
    death: "1883",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Vasudev_Balwant_Phadke.jpg?width=600",
    shortBio: "Widely regarded as the 'Father of Indian Armed Rebellion'.",
    fullBio: "Vasudev Balwant Phadke was an early revolutionary who organized an insurgent group called the Ramoshi People's Force in the 1870s to overthrow British rule through armed struggle.",
    tags: ["Revolutionary", "Early Resistance", "Ramoshi Force"]
  },

  // Gujarat
  {
    id: 11,
    name: "Sardar Vallabhbhai Patel",
    slug: slugify("Sardar Vallabhbhai Patel"),
    state: "gujarat",
    birth: "1875",
    death: "1950",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Sardar_Patel.jpg?width=600",
    shortBio: "The 'Iron Man of India' who led the Bardoli Satyagraha.",
    fullBio: "Sardar Vallabhbhai Patel was a senior leader of the Indian National Congress and one of the founding fathers of the Republic of India. He led the Bardoli Satyagraha against British tax hikes and later united over 560 princely states.",
    tags: ["Congress", "Satyagraha", "Iron Man"]
  },
  {
    id: 12,
    name: "Mahatma Gandhi",
    slug: slugify("Mahatma Gandhi"),
    state: "gujarat",
    birth: "1869",
    death: "1948",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Mahatma-Gandhi%2C_studio%2C_1931.jpg?width=600",
    shortBio: "The 'Father of the Nation' who led India to independence through non-violence.",
    fullBio: "Mohandas Karamchand Gandhi was an Indian lawyer, anti-colonial nationalist, and political ethicist who employed nonviolent civil disobedience (Satyagraha) to lead the successful campaign for India's independence from British rule.",
    tags: ["Congress", "Non-violence", "Father of Nation"],
    quote: "Be the change that you wish to see in the world.",
    books: [
      { title: "The Story of My Experiments with Truth", author: "M. K. Gandhi", type: "Autobiography", link: "https://www.goodreads.com/search?q=The+Story+of+My+Experiments+with+Truth" },
      { title: "Hind Swaraj", author: "M. K. Gandhi", type: "Political Treatise", link: "https://www.goodreads.com/search?q=Hind+Swaraj+Gandhi" }
    ]
  },
  {
    id: 26,
    name: "Madam Bhikaiji Cama",
    slug: slugify("Madam Bhikaiji Cama"),
    state: "gujarat",
    birth: "1861",
    death: "1936",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Bhikaiji_Cama.jpg?width=600",
    shortBio: "Unfurled an early version of the Indian flag on foreign soil in 1907.",
    fullBio: "Bhikaiji Cama was a prominent figure in the Indian independence movement who operated from Europe. At the International Socialist Congress in Stuttgart in 1907, she hoisted an early version of the Indian flag.",
    tags: ["Revolutionary", "Internationalist", "Pioneer"]
  },

  // Uttar Pradesh
  {
    id: 13,
    name: "Mangal Pandey",
    slug: slugify("Mangal Pandey"),
    state: "uttar-pradesh",
    birth: "1827",
    death: "1857",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Mangal_Pandey.jpg?width=600",
    shortBio: "A key figure in the events immediately preceding the 1857 Revolt.",
    fullBio: "Mangal Pandey was an Indian soldier who played a key role in the events immediately preceding the outbreak of the Indian Rebellion of 1857. He defied and attacked British officers at Barrackpore, sparking the First War of Independence.",
    tags: ["1857 Revolt", "Sepoy", "Martyr"]
  },
  {
    id: 14,
    name: "Chandra Shekhar Azad",
    slug: slugify("Chandra Shekhar Azad"),
    state: "uttar-pradesh",
    birth: "1906",
    death: "1931",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Chandra_Shekhar_Azad.jpg?width=600",
    shortBio: "A revolutionary who reorganized the HRA with Bhagat Singh.",
    fullBio: "Chandra Shekhar Azad was an Indian revolutionary who reorganized the Hindustan Republican Association (HRA) under the new name of Hindustan Socialist Republican Army (HSRA). He famously vowed to remain 'Azad' (free) and died fighting British police at Alfred Park.",
    tags: ["Revolutionary", "HSRA", "Martyr"],
    quote: "Dushman ki goliyon ka hum samna karenge, Azad hi rahe hain, Azad hi rahenge.",
    keyEvents: [
      { year: "1925", title: "Kakori Train Action", detail: "Participated in the historic train raid near Lucknow to fund revolutionary activities." },
      { year: "1928", title: "Reorganized HSRA", detail: "Joined forces with Bhagat Singh to transform HRA into the Hindustan Socialist Republican Association." },
      { year: "1931", title: "Alfred Park Stand", detail: "Fought British police single-handedly in Prayagraj until his final bullet." }
    ],
    books: [
      { title: "Chandra Shekhar Azad: The Untold Story", author: "Manmathnath Gupta", type: "Biography", link: "https://www.goodreads.com/search?q=Chandra+Shekhar+Azad" }
    ]
  },
  {
    id: 27,
    name: "Rani Lakshmibai",
    slug: slugify("Rani Lakshmibai"),
    state: "uttar-pradesh",
    birth: "1828",
    death: "1858",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Rani_of_Jhansi.jpg?width=600",
    shortBio: "The Queen of Jhansi and an iconic warrior leader of the 1857 Rebellion.",
    fullBio: "Rani Lakshmibai was the Maharani consort of the Maratha princely state of Jhansi. She became a leading symbol of resistance to the British Raj after fighting fiercely to defend her kingdom during the 1857 uprising.",
    tags: ["Queen", "1857 Revolt", "Martyr"]
  },

  // Bihar
  {
    id: 15,
    name: "Kunwar Singh",
    slug: slugify("Kunwar Singh"),
    state: "bihar",
    birth: "1777",
    death: "1858",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Babu_Kunwar_Singh.jpg?width=600",
    shortBio: "Led the 1857 Revolt in Bihar at the age of 80.",
    fullBio: "Babu Kunwar Singh was a zamindar of Jagdishpur who led a contingent of soldiers against the British East India Company during the Indian Rebellion of 1857. Despite being in his 80s, he fought brilliantly in the Battle of Arrah.",
    tags: ["1857 Revolt", "Zamindar", "Bihar"]
  },
  {
    id: 16,
    name: "Rajendra Prasad",
    slug: slugify("Rajendra Prasad"),
    state: "bihar",
    birth: "1884",
    death: "1963",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Dr._Rajendra_Prasad.jpg?width=600",
    shortBio: "A close associate of Gandhi and the first President of India.",
    fullBio: "Rajendra Prasad was an Indian politician, lawyer, journalist, and scholar. He joined Mahatma Gandhi during the Champaran Satyagraha and later served as President of the Constituent Assembly and the first President of India.",
    tags: ["Congress", "Gandhian", "First President"]
  },
  {
    id: 28,
    name: "Jayaprakash Narayan",
    slug: slugify("Jayaprakash Narayan"),
    state: "bihar",
    birth: "1902",
    death: "1979",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Jayaprakash_Narayan.jpg?width=600",
    shortBio: "Hero of the Quit India Movement who led underground resistance.",
    fullBio: "Jayaprakash Narayan, popularly known as JP or Lok Nayak, was a socialist leader and independence activist who escaped from Hazaribagh Central Jail in 1942 to organize underground resistance against British rule.",
    tags: ["Socialist", "Quit India", "Lok Nayak"]
  },

  // Karnataka
  {
    id: 17,
    name: "Kittur Chennamma",
    slug: slugify("Kittur Chennamma"),
    state: "karnataka",
    birth: "1778",
    death: "1829",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Kittur_Chennamma.jpg?width=600",
    shortBio: "Led an armed rebellion against the British in 1824.",
    fullBio: "Kittur Chennamma was the queen of Kittur, a princely state in Karnataka. She led an armed rebellion against the British East India Company in 1824 in defiance of the Doctrine of Lapse, decades before the 1857 revolt.",
    tags: ["Queen", "Early Resistance", "Karnataka"]
  },
  {
    id: 18,
    name: "Sangolli Rayanna",
    slug: slugify("Sangolli Rayanna"),
    state: "karnataka",
    birth: "1798",
    death: "1831",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Sangolli_Rayanna.jpg?width=600",
    shortBio: "The army chief of Kittur who fought the British using guerrilla tactics.",
    fullBio: "Sangolli Rayanna was the army chief of the Kittur kingdom. After the capture of Queen Chennamma, he continued the fight against the British using guerrilla warfare tactics until he was captured and hanged.",
    tags: ["Army Chief", "Guerrilla Warfare", "Kittur"]
  },

  // Kerala
  {
    id: 19,
    name: "Velu Thampi Dalawa",
    slug: slugify("Velu Thampi Dalawa"),
    state: "kerala",
    birth: "1765",
    death: "1809",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Velu_Thampi_Dalawa.jpg?width=600",
    shortBio: "Issued the historic Kundara Proclamation calling for armed rebellion.",
    fullBio: "Velu Thampi Dalawa was the Prime Minister (Dalawa) of the princely state of Travancore. In 1809, he issued the historic Kundara Proclamation calling for an armed uprising against the British East India Company.",
    tags: ["Prime Minister", "Early Resistance", "Kerala"]
  },
  {
    id: 29,
    name: "Pazhassi Raja",
    slug: slugify("Pazhassi Raja"),
    state: "kerala",
    birth: "1753",
    death: "1805",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Pazhassi_Raja.jpg?width=600",
    shortBio: "The 'Lion of Kerala' who waged prolonged guerrilla war against the British.",
    fullBio: "Kerala Varma Pazhassi Raja was a warrior prince from Kottayam (Malabar) who fought the British East India Company in the Cotiote War from 1793 to 1805 using brilliant jungle guerrilla tactics.",
    tags: ["Warrior King", "Guerrilla Warfare", "Early Resistance"]
  },

  // Odisha
  {
    id: 20,
    name: "Baji Rout",
    slug: slugify("Baji Rout"),
    state: "odisha",
    birth: "1926",
    death: "1938",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Baji_Rout.jpg?width=600",
    shortBio: "The youngest martyr of the Indian independence movement.",
    fullBio: "Baji Rout was a boat boy who was shot dead by British police in 1938 for refusing to ferry them across the Brahmani river at night. At just 12 years old, he became the youngest martyr of the Indian independence movement.",
    tags: ["Martyr", "Child Hero", "Odisha"]
  },
  {
    id: 30,
    name: "Bakshi Jagabandhu",
    slug: slugify("Bakshi Jagabandhu"),
    state: "odisha",
    birth: "1773",
    death: "1829",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Bakshi_Jagabandhu.jpg?width=600",
    shortBio: "Commander who led the historic Paika Rebellion of 1817 against the British.",
    fullBio: "Bakshi Jagabandhu Bidyadhar was the commander of the forces of the King of Khordha. He led the Paika Rebellion in 1817, one of the earliest organized armed uprisings against British East India Company rule.",
    tags: ["Paika Rebellion", "Commander", "Early Resistance"]
  },

  // Rajasthan
  {
    id: 31,
    name: "Vijay Singh Pathik",
    slug: slugify("Vijay Singh Pathik"),
    state: "rajasthan",
    birth: "1882",
    death: "1954",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Vijay_Singh_Pathik.jpg?width=600",
    shortBio: "Leader of the Bijolia peasant movement against feudal and British oppression.",
    fullBio: "Vijay Singh Pathik was an Indian revolutionary and satyagrahi who spearheaded the Bijolia movement in Mewar, inspiring peasant uprisings across Rajputana.",
    tags: ["Peasant Leader", "Satyagraha", "Revolutionary"]
  },
  {
    id: 32,
    name: "Kesari Singh Barhath",
    slug: slugify("Kesari Singh Barhath"),
    state: "rajasthan",
    birth: "1872",
    death: "1941",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Kesari_Singh_Barhath.jpg?width=600",
    shortBio: "Revolutionary poet who awakened anti-British sentiment in Rajputana.",
    fullBio: "Kesari Singh Barhath was a prominent revolutionary and poet from Rajasthan who wrote 'Chetavani ra Chungatya' to dissuade the Maharana of Mewar from attending the 1903 Delhi Durbar.",
    tags: ["Poet", "Revolutionary", "Rajasthan"]
  },

  // Madhya Pradesh
  {
    id: 33,
    name: "Tatya Tope",
    slug: slugify("Tatya Tope"),
    state: "madhya-pradesh",
    birth: "1814",
    death: "1859",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Tatya_Tope.jpg?width=600",
    shortBio: "A brilliant guerrilla tactician and key general in the 1857 Rebellion.",
    fullBio: "Tatya Tope was one of the most notable generals in the Indian Rebellion of 1857. Even after key strongholds fell, he waged a relentless guerrilla campaign across Central India until his capture in 1859.",
    tags: ["1857 Revolt", "Guerrilla Warfare", "General"]
  },
  {
    id: 34,
    name: "Rani Avantibai",
    slug: slugify("Rani Avantibai"),
    state: "madhya-pradesh",
    birth: "1831",
    death: "1858",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Rani_Avantibai.jpg?width=600",
    shortBio: "Warrior queen of Ramgarh who led an army against the British in 1857.",
    fullBio: "Rani Avantibai Lodhi was the queen of Ramgarh in Madhya Pradesh. When the British annexed her kingdom, she raised an army of 4,000 soldiers and personally led them into battle during the 1857 Revolt.",
    tags: ["Queen", "1857 Revolt", "Martyr"]
  },

  // Haryana
  {
    id: 35,
    name: "Rao Tula Ram",
    slug: slugify("Rao Tula Ram"),
    state: "haryana",
    birth: "1825",
    death: "1863",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Rao_Tula_Ram.jpg?width=600",
    shortBio: "A key leader of the 1857 Revolt in Haryana who fought at Narnaul.",
    fullBio: "Rao Tula Ram was an Ahirwal ruler and one of the principal leaders of the 1857 Rebellion in Haryana. He organized troops in Rewari and fought fierce battles against British forces at Narnaul.",
    tags: ["1857 Revolt", "Military Leader", "Haryana"]
  },

  // Himachal Pradesh
  {
    id: 36,
    name: "Baba Kanshi Ram",
    slug: slugify("Baba Kanshi Ram"),
    state: "himachal-pradesh",
    birth: "1882",
    death: "1943",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Baba_Kanshi_Ram.jpg?width=600",
    shortBio: "Known as 'Pahari Gandhi', he wore only black clothes until independence.",
    fullBio: "Baba Kanshi Ram was a poet and freedom fighter from Kangra who pledged to wear only black clothes after the execution of Bhagat Singh, Rajguru, and Sukhdev until India achieved freedom.",
    tags: ["Pahari Gandhi", "Poet", "Activist"]
  },

  // Uttarakhand
  {
    id: 37,
    name: "Chandra Singh Garhwali",
    slug: slugify("Chandra Singh Garhwali"),
    state: "uttarakhand",
    birth: "1891",
    death: "1979",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Chandra_Singh_Garhwali.jpg?width=600",
    shortBio: "Refused British orders to fire on unarmed protesters in Peshawar in 1930.",
    fullBio: "Chandra Singh Garhwali was a soldier in the Royal Garhwal Rifles who famously refused to open fire on unarmed Khudai Khidmatgar protesters during the Qissa Khwani Bazaar demonstrations in 1930.",
    tags: ["Soldier", "Civil Disobedience", "Hero"]
  },

  // Jharkhand
  {
    id: 38,
    name: "Birsa Munda",
    slug: slugify("Birsa Munda"),
    state: "jharkhand",
    birth: "1875",
    death: "1900",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Birsa_Munda.jpg?width=600",
    shortBio: "Tribal folk hero who led the 'Ulgulan' movement against British policies.",
    fullBio: "Birsa Munda was a young tribal freedom fighter and religious leader belonging to the Munda tribe. He spearheaded the Ulgulan (Great Tumult) in the late 19th century against British land-grabbing and exploitation.",
    tags: ["Tribal Leader", "Ulgulan", "Folk Hero"]
  },
  {
    id: 39,
    name: "Sidhu and Kanhu Murmu",
    slug: slugify("Sidhu and Kanhu Murmu"),
    state: "jharkhand",
    birth: "1815",
    death: "1856",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Sidhu_Kanhu.jpg?width=600",
    shortBio: "Leaders of the historic Santhal Rebellion (1855–1856).",
    fullBio: "Sidhu and Kanhu Murmu were brothers who mobilized over 10,000 Santhals in the Santhal Hul against British colonial authorities and corrupt moneylenders in present-day Jharkhand.",
    tags: ["Tribal Leaders", "Santhal Hul", "Martyrs"]
  },

  // Chhattisgarh
  {
    id: 40,
    name: "Veer Narayan Singh",
    slug: slugify("Veer Narayan Singh"),
    state: "chhattisgarh",
    birth: "1795",
    death: "1857",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Veer_Narayan_Singh.jpg?width=600",
    shortBio: "First martyr of Chhattisgarh in the 1857 War of Independence.",
    fullBio: "Veer Narayan Singh was a landlord from Sonakhan who distributed hoarded grain to starving villagers during the 1856 famine and subsequently led an armed uprising against the British in 1857.",
    tags: ["1857 Revolt", "Martyr", "Tribal Hero"]
  },

  // Assam
  {
    id: 41,
    name: "Kanaklata Barua",
    slug: slugify("Kanaklata Barua"),
    state: "assam",
    birth: "1924",
    death: "1942",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Kanaklata_Barua.jpg?width=600",
    shortBio: "Shot dead at age 17 while hoisting the Indian flag during Quit India.",
    fullBio: "Kanaklata Barua, also known as Birbala, was an Assamese freedom fighter who was fatally shot by British police while leading a procession to unfurl the National Flag at Gohpur police station in 1942.",
    tags: ["Quit India", "Martyr", "Youth Hero"]
  },

  // Manipur
  {
    id: 42,
    name: "Rani Gaidinliu",
    slug: slugify("Rani Gaidinliu"),
    state: "manipur",
    birth: "1915",
    death: "1993",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Rani_Gaidinliu.jpg?width=600",
    shortBio: "Led an armed uprising against British rule in Manipur and Nagaland at age 16.",
    fullBio: "Rani Gaidinliu was a Naga spiritual and political leader who joined the Heraka movement to drive out the British. Arrested at 16, she spent 14 years in prison until India gained independence.",
    tags: ["Tribal Leader", "Naga Resistance", "Freedom Fighter"]
  },

  // Meghalaya
  {
    id: 43,
    name: "U Tirot Sing",
    slug: slugify("U Tirot Sing"),
    state: "meghalaya",
    birth: "1802",
    death: "1835",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/U_Tirot_Sing.jpg?width=600",
    shortBio: "Khasi chief who waged a four-year war against British encroachment.",
    fullBio: "U Tirot Sing Syiem was the chief of Nongkhlaw who declared war against the British East India Company in 1829 when they attempted to construct a road through the Khasi Hills without consent.",
    tags: ["Khasi Chief", "Early Resistance", "Meghalaya"]
  },

  // Nagaland
  {
    id: 44,
    name: "Haipou Jadonang",
    slug: slugify("Haipou Jadonang"),
    state: "nagaland",
    birth: "1905",
    death: "1931",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Haipou_Jadonang.jpg?width=600",
    shortBio: "Rongmei Naga leader who spearheaded anti-British resistance in the hills.",
    fullBio: "Haipou Jadonang was a spiritual and political leader who organized the Naga tribes against oppressive British taxes and forced labor. He was hanged by the British in Imphal in 1931.",
    tags: ["Naga Leader", "Martyr", "Heraka Movement"]
  },

  // Mizoram
  {
    id: 45,
    name: "Ropuiliani",
    slug: slugify("Ropuiliani"),
    state: "mizoram",
    birth: "1828",
    death: "1895",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Ropuiliani.jpg?width=600",
    shortBio: "Mizo chieftainess who defied British taxation and died in prison.",
    fullBio: "Ropuiliani was a prominent Mizo chief who fiercely opposed British colonial administration, refusing to pay taxes or supply forced labor. She was imprisoned in Chittagong where she died in 1895.",
    tags: ["Chieftainess", "Early Resistance", "Martyr"]
  },

  // Arunachal Pradesh
  {
    id: 46,
    name: "Matmur Jamoh",
    slug: slugify("Matmur Jamoh"),
    state: "arunachal-pradesh",
    birth: "1875",
    death: "1947",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Matmur_Jamoh.jpg?width=600",
    shortBio: "Adi tribal chief who resisted British expeditions in the Anglo-Abor War.",
    fullBio: "Matmur Jamoh was an Adi leader from Yagrung village who led armed resistance against British intrusion into Adi territory in 1911 and was subsequently deported to the Cellular Jail.",
    tags: ["Tribal Chief", "Anglo-Abor War", "Cellular Jail"]
  },

  // Tripura
  {
    id: 47,
    name: "Birendra Kishore Roaza",
    slug: slugify("Birendra Kishore Roaza"),
    state: "tripura",
    birth: "1901",
    death: "1986",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Tripura_freedom_fighter.jpg?width=600",
    shortBio: "Led tribal resistance against colonial and feudal exploitation in Tripura.",
    fullBio: "Birendra Kishore Roaza was a prominent tribal leader who mobilized the Reang and Tripuri communities against oppressive colonial taxation and feudal practices.",
    tags: ["Tribal Leader", "Anti-Feudal", "Tripura"]
  },

  // Sikkim
  {
    id: 48,
    name: "Tashi Tshering",
    slug: slugify("Tashi Tshering"),
    state: "sikkim",
    birth: "1890",
    death: "1951",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Tashi_Tshering.jpg?width=600",
    shortBio: "Led the Sikkim State Congress for democratic reform and Indian integration.",
    fullBio: "Tashi Tshering was a pioneering political leader in Sikkim who founded the Sikkim State Congress in 1947, advocating for the abolition of landlordism and closer integration with independent India.",
    tags: ["Democratic Reform", "Congress", "Sikkim"]
  },

  // Telangana
  {
    id: 49,
    name: "Komaram Bheem",
    slug: slugify("Komaram Bheem"),
    state: "telangana",
    birth: "1901",
    death: "1940",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Komaram_Bheem.jpg?width=600",
    shortBio: "Gond leader who coined the slogan 'Jal, Jangal, Zameen'.",
    fullBio: "Komaram Bheem was a tribal leader who fought against the Asaf Jahi dynasty and British-backed feudalism for the rights of the Gond people over water, forest, and land.",
    tags: ["Tribal Leader", "Guerrilla Warfare", "Telangana"],
    quote: "Jal, Jangal, Zameen (Water, Forest, Land)."
  },

  // Goa
  {
    id: 50,
    name: "Tristao de Braganca Cunha",
    slug: slugify("Tristao de Braganca Cunha"),
    state: "goa",
    birth: "1891",
    death: "1958",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Tristao_de_Braganca_Cunha.jpg?width=600",
    shortBio: "Known as the 'Father of Goan Nationalism' against Portuguese rule.",
    fullBio: "Tristão de Bragança Cunha founded the Goa Congress Committee in 1928 and campaigned tirelessly to unite Goa's anti-colonial struggle with the broader Indian independence movement.",
    tags: ["Goa Liberation", "Nationalist", "Writer"]
  },

  // Delhi
  {
    id: 51,
    name: "Aruna Asaf Ali",
    slug: slugify("Aruna Asaf Ali"),
    state: "delhi",
    birth: "1909",
    death: "1996",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Aruna_Asaf_Ali.jpg?width=600",
    shortBio: "Known as the 'Grand Old Lady' of the Independence Movement.",
    fullBio: "Aruna Asaf Ali was a prominent educator and political activist who famously hoisted the Indian National flag at Gowalia Tank maidan during the 1942 Quit India Movement and led underground resistance from Delhi.",
    tags: ["Quit India", "Underground Leader", "Bharat Ratna"]
  },

  // Jammu and Kashmir
  {
    id: 52,
    name: "Maqbool Sherwani",
    slug: slugify("Maqbool Sherwani"),
    state: "jammu-and-kashmir",
    birth: "1923",
    death: "1947",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Maqbool_Sherwani.jpg?width=600",
    shortBio: "Delayed invading forces in Baramulla in 1947, saving Srinagar.",
    fullBio: "Maqbool Sherwani was a National Conference activist who misdirected and delayed invading raiders in Baramulla in October 1947, buying crucial time for Indian troops to land and secure Srinagar before he was martyred.",
    tags: ["Martyr", "Hero of Kashmir", "Activist"]
  },

  // Andaman and Nicobar Islands
  {
    id: 53,
    name: "Diwan Singh Kalepani",
    slug: slugify("Diwan Singh Kalepani"),
    state: "andaman-and-nicobar-islands",
    birth: "1897",
    death: "1944",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Diwan_Singh_Kalepani.jpg?width=600",
    shortBio: "Doctor, poet, and humanitarian martyred in the Andaman Islands.",
    fullBio: "Dr. Diwan Singh Kalepani served in the Andaman Islands, working for communal harmony and social upliftment. He was arrested and tortured to death in Cellular Jail by Japanese occupation forces in 1944 for protecting locals.",
    tags: ["Poet", "Doctor", "Martyr"]
  },

  // Puducherry
  {
    id: 54,
    name: "V. Subbiah",
    slug: slugify("V. Subbiah"),
    state: "puducherry",
    birth: "1911",
    death: "1993",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/V._Subbiah.jpg?width=600",
    shortBio: "Spearheaded the freedom movement against French colonial rule in Puducherry.",
    fullBio: "V. Subbiah was a trade unionist and freedom fighter who led mass labor and anti-colonial movements in French India, playing a decisive role in Puducherry's merger with the Indian Union.",
    tags: ["French India", "Labor Leader", "Activist"]
  },

  // Dadra and Nagar Haveli and Daman and Diu
  {
    id: 55,
    name: "Appasaheb Karmalkar",
    slug: slugify("Appasaheb Karmalkar"),
    state: "dadra-and-nagar-haveli-and-daman-and-diu",
    birth: "1902",
    death: "1974",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Appasaheb_Karmalkar.jpg?width=600",
    shortBio: "Led the liberation of Dadra and Nagar Haveli from Portuguese rule in 1954.",
    fullBio: "Appasaheb Karmalkar was a leader of the United Front of Goans who organized and led the successful operation that freed Dadra and Nagar Haveli from Portuguese colonial rule.",
    tags: ["Liberation Leader", "Anti-Colonial", "Pioneer"]
  },

  // Lakshadweep
  {
    id: 56,
    name: "P. M. Sayeed",
    slug: slugify("P. M. Sayeed"),
    state: "lakshadweep",
    birth: "1941",
    death: "2005",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/P._M._Sayeed.jpg?width=600",
    shortBio: "Prominent public leader who championed the civic integration of Lakshadweep.",
    fullBio: "Growing up amid the final years of colonial administration in the Laccadive Islands, P. M. Sayeed emerged as a key voice representing the islanders' aspirations in post-independence India.",
    tags: ["Island Leader", "Public Service", "Lakshadweep"]
  }
];
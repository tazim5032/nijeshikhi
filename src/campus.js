// Real campus photos from Wikimedia Commons, shown as a faint watermark ("jolchap") behind each page.
// All are CC BY-SA licensed; the credit for the photo on screen is shown in the footer.
const thumb = (path, w = 1280) => `https://upload.wikimedia.org/wikipedia/commons/thumb/${path}/${w}px-${path.split('/').pop()}`;

export const CAMPUSES = [
  {
    name: 'ঢাকা বিশ্ববিদ্যালয়', place: 'কার্জন হল',
    img: thumb('b/be/Curzon_Hall%2C_Dhaka_University_06.jpg'),
    file: 'Curzon_Hall,_Dhaka_University_06.jpg', author: 'Tarunsamanta', license: 'CC BY-SA 4.0',
  },
  {
    name: 'বাংলাদেশ প্রকৌশল বিশ্ববিদ্যালয় (বুয়েট)', place: 'প্রধান ফটক',
    img: thumb('1/1e/Buet_entance_2019.jpg'),
    file: 'Buet_entance_2019.jpg', author: 'Wiki Ruhan', license: 'CC BY-SA 4.0',
  },
  {
    name: 'রাজশাহী বিশ্ববিদ্যালয়', place: 'ক্যাম্পাসের পথ',
    img: thumb('a/a4/Rajshahi_University_Campus.jpg'),
    file: 'Rajshahi_University_Campus.jpg', author: 'Tanvir Rahat', license: 'CC BY-SA 4.0',
  },
  {
    name: 'রাজশাহী প্রকৌশল ও প্রযুক্তি বিশ্ববিদ্যালয় (রুয়েট)', place: 'প্রধান ফটক',
    img: 'https://upload.wikimedia.org/wikipedia/commons/5/58/Ruet_campus_gate.jpg',
    file: 'Ruet_campus_gate.jpg', author: 'Josephite 25', license: 'CC BY-SA 4.0',
  },
  {
    name: 'চট্টগ্রাম বিশ্ববিদ্যালয়', place: 'শাহজালাল হলের ফটক',
    img: thumb('d/dc/Entrance_of_Shahjalal_Hall%2C_University_of_Chittagong_%2801%29.jpg'),
    file: 'Entrance_of_Shahjalal_Hall,_University_of_Chittagong_(01).jpg', author: 'Moheen Reeyad', license: 'CC BY-SA 4.0',
  },
  {
    name: 'শাহজালাল বিজ্ঞান ও প্রযুক্তি বিশ্ববিদ্যালয়', place: 'ক্যাম্পাসের পথ',
    img: 'https://upload.wikimedia.org/wikipedia/commons/5/51/Road2C_Shahjalal_University_of_Science_and_Technology_bySohailmfk.jpg',
    file: 'Road2C_Shahjalal_University_of_Science_and_Technology_bySohailmfk.jpg', author: 'Sohailmfk', license: 'CC BY-SA 3.0',
  },
];

export function campusFor(key) {
  let h = 0;
  for (const ch of key) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return CAMPUSES[h % CAMPUSES.length];
}

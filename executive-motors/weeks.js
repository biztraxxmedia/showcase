/* CHAD'S WEEKLY DROPS. Newest goes FIRST. To add a week, copy one whole { ... }, block, paste it at the very top of the list, and change it.
   videos: [file name, title, label, one line about it, seconds, shape]   file: videos/executive-motors/NAME.mp4, cover: posters/executive-motors/NAME.jpg
   ads and screens: [file name, title]   file: assets/executive-motors/NAME.jpg
   Shapes: '3/4' upright, '9/16' phone, '16/9' wide. Leave out any part a week does not have. Never delete an old week, it just moves down. */
const WEEKS=[
 {date:'December 31, 2026',name:'The Everyday Executive Treatment',note:'Same songs, same look, all regular cars, trucks and SUVs off your lot.',
  videos:[
   ['everyday-qr-rotation','New Year\'s QR Rotation, everyday rides','Pinned video','Fourteen regular cars, trucks and SUVs, each with its price and its own QR code.',30,'9/16'],
   ['everyday-rollin-right',"Rollin' Right, everyday rides",'Commercial','Your regular lineup, same song.',31,'3/4'],
   ['everyday-columbia',"Rollin' Down Columbia, everyday rides",'Commercial','Same Saturday night cruise, regular cars and trucks.',30,'3/4']]},
 {date:'December 31, 2026',name:'Your first drop',note:'Your cars, your name, your song. Ready to post.',
  videos:[
   ['rollin-right',"Rollin' Right",'Commercial','Your showroom, your lineup, and the song made for you.',31,'3/4'],
   ['flagship',"Rollin' Down Columbia",'Commercial','Saturday night cruise with your trucks and classics.',30,'3/4'],
   ['new-years-qr-rotation','New Year\'s QR Rotation','Pinned video','Fourteen vehicles, each with its price and its own QR code.',30,'9/16'],
   ['rollin-right-wide',"Rollin' Right, wide",'Commercial','Sideways, for YouTube, TV or the website.',31,'16/9']],
  ads:[['ad-pin','Pinned ad'],['ad-c10','1969 C10'],['ad-chevy54','1954 Chevy 150'],['ad-hummer','1998 Hummer H1'],['ad-escalade','2024 Escalade ESV']],
  screens:[['sc-c10','1969 Chevy C10'],['sc-camry','2016 #18 Camry race car'],['sc-escalade','2024 Escalade ESV'],['sc-chevy54','1954 Chevy 150'],['sc-f450','2016 Ford F-450'],['sc-hummer','1998 Hummer H1'],['sc-x7','2023 BMW X7'],['sc-ct6','2018 Cadillac CT6']]}
];

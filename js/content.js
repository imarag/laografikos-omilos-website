/* Everything on the page that changes often. Each text comes twice: Greek, then English. */

/* [picture, video or '', part of the picture to keep, name, name, text, text, three facts].
   Each fact is [label, label, value, value]. Pictures are stand-ins.
   To add a video, put it in dance/ and write e.g. 'dance/siganos.mp4' in the second place. */
const DANCES = [
['photo/harbour-women.jpg','','45% 45%','Χανιώτικος συρτός','Chaniotikos syrtos','Ο χορός του τόπου μας. Βήματα χαμηλά και συρτά, χέρια πιασμένα στο ύψος των ώμων, κι ο πρώτος αυτοσχεδιάζει.','The dance of our own region. Low, gliding steps, hands held at shoulder height, and a leader who improvises.',
  [['Τόπος','Region','Χανιά','Chania'], ['Πιάσιμο','Hold','Χέρια στο ύψος των ώμων','Hands at shoulder height'], ['Βήμα','Step','Χαμηλό και συρτό','Low and gliding']]],
['photo/shoulders.jpg','','50% 60%','Σιγανός','Siganos','Αργός, σχεδόν σαν περπάτημα. Οι χορευτές πιάνονται από τους ώμους.','Slow, almost a walk. The dancers hold each other by the shoulders.',
  [['Ρυθμός','Pace','Αργός','Slow'], ['Πιάσιμο','Hold','Από τους ώμους','By the shoulders'], ['Βήμα','Step','Σχεδόν περπάτημα','Almost a walk']]],
['dance/pentozali.jpg','dance/pentozali.mp4','88% 50%','Πεντοζάλι','Pentozali','Γρήγορο και πολεμικό. Η παράδοση το συνδέει με την επανάσταση του Δασκαλογιάννη, το 1770.','Fast and warlike. Tradition links it to the revolt of Daskalogiannis in 1770.',
  [['Ρυθμός','Pace','Γρήγορος','Fast'], ['Χαρακτήρας','Character','Πολεμικός','Warlike'], ['Παράδοση','Tradition','Επανάσταση του 1770','Revolt of 1770']]],
['photo/stage-four.jpg','','50% 45%','Μαλεβιζιώτης','Maleviziotis','Από το Μαλεβίζι του Ηρακλείου. Οκτώ βήματα μπρος, οκτώ πίσω, και πηδήματα.','From Malevizi, near Heraklion. Eight steps forward, eight back, and plenty of leaps.',
  [['Τόπος','Region','Μαλεβίζι Ηρακλείου','Malevizi, Heraklion'], ['Βήματα','Steps','Οκτώ μπρος, οκτώ πίσω','Eight forward, eight back'], ['Χαρακτήρας','Character','Με πηδήματα','Full of leaps']]],
['photo/lights.jpg','','40% 60%','Σούστα','Sousta','Ζευγάρια αντικριστά. Ένας χορός που διηγείται έναν έρωτα.','Couples, face to face. A dance that tells a love story.',
  [['Χορευτές','Dancers','Ζευγάρια','Couples'], ['Θέση','Position','Αντικριστά','Face to face'], ['Θέμα','Theme','Ο έρωτας','Love']]]
];

/* SAMPLE: invented until the real timetable arrives. [group, group, text, text, days, days, hours] */
const CLASSES = [
['Παιδιά','Children','Έως 12 ετών. Τα πρώτα βήματα, με παιχνίδι και ρυθμό.','Up to 12. First steps, through play and rhythm.','Τρίτη και Πέμπτη','Tuesday and Thursday','17:30–18:30'],
['Έφηβοι','Teenagers','Οι χοροί της Κρήτης, και η πρώτη παράσταση.','The dances of Crete, and a first performance.','Τρίτη και Πέμπτη','Tuesday and Thursday','18:45–19:45'],
['Αρχάριοι','Beginners','Για ενήλικες που δεν έχουν χορέψει ποτέ.','For adults who have never danced.','Δευτέρα και Τετάρτη','Monday and Wednesday','19:00–20:00'],
['Προχωρημένοι','Advanced','Ταλίμια, αυτοσχεδιασμός και παραστάσεις.','Talimia, improvisation and performances.','Δευτέρα και Τετάρτη','Monday and Wednesday','20:15–21:30']
];

/* [date, date, title, title, place, place] */
const EVENTS = [['Οκτώβριος 2026','October 2026','Παγκόσμιο Φεστιβάλ Χορού Cheonan','Cheonan World Dance Festival','Νότια Κορέα','South Korea'],
['25 Αυγούστου 2026','25 August 2026','Αναπαράσταση κρητικού γάμου','Re-enactment of a Cretan wedding','Παραδοσιακή Στράτα, Παλιό Λιμάνι Χανίων','Traditional Strata, Old Harbour of Chania'],
['15 Δεκεμβρίου 2025','15 December 2025','Στα Βήματα της Παράδοσης: Νοσταλγικά Χριστούγεννα','In the Steps of Tradition: Nostalgic Christmas','Θέατρο Μίκης Θεοδωράκης','Mikis Theodorakis Theatre']];

/* [label, label, value, value, link] */
const CONTACT = [['Τηλέφωνα','Phone','698 430 3901','698 430 3901','tel:+306984303901'],['','','690 656 8782','690 656 8782','tel:+306906568782'],
['Μαθήματα','Classes','Πιθάρι Ακρωτηρίου','Pithari, Akrotiri'],['Διεύθυνση','Address','Παπαναστασίου 178, Χανιά','178 Papanastasiou, Chania'],
['Email','Email','agiasmenaki@yahoo.gr','agiasmenaki@yahoo.gr','mailto:agiasmenaki@yahoo.gr'],['Facebook','Facebook','Η σελίδα μας','Our page','https://www.facebook.com/profile.php?id=100065490369580']];

/* [file in photo/, width / height, part to keep on phones, title, title, line, line]. Captions are drafts. */
const PHOTOS = [
['harbour-women',1.779,'40% 50%','Στο παλιό λιμάνι','At the old harbour','Χανιά, δίπλα στο κύμα','Chania, right by the water'],
['stage-flag',1.500,'50% 50%','Κάτω από τη γαλανόλευκη','Under the Greek flag','Παγκόσμιο Φεστιβάλ Χορού, Cheonan','Cheonan World Dance Festival'],
['harbour-leap',0.545,'50% 45%','Το ταλίμι','The talimi','Απέναντι από τον Φάρο','Across from the lighthouse'],
['class-circle',1.333,'40% 50%','Στο μάθημα','In class','Πιθάρι Ακρωτηρίου, Τρίτη βράδυ','Pithari, Akrotiri, on a weeknight'],
['stage-red',1.500,'50% 50%','Στη μεγάλη σκηνή','On the big stage','Νότια Κορέα','South Korea'],
['spin',0.677,'50% 45%','Η στροφή','The turn','Η φορεσιά χορεύει κι αυτή','The costume dances too'],
['capes',0.750,'50% 40%','Με το σαρίκι και την κάπα','In sariki and cape','Πριν από την παρέλαση','Before the parade'],
['stage-men',1.498,'50% 45%','Στη σειρά, μπροστά','In line, out front','Οι άντρες ανοίγουν τον χορό','The men open the dance'],
['palace',1.333,'50% 50%','Στο παλάτι','At the palace','Γκιονγκμπόκγκουνγκ, Σεούλ','Gyeongbokgung, Seoul'],
['crowd',1.523,'50% 50%','Το πήδημα','The leap','Ένα χέρι τον κρατά, όλοι κοιτούν','One hand holds him, everyone watches'],
['venue',1.333,'50% 50%','Ανάμεσα στα τραπέζια','Among the tables','Σε εκδήλωση, με τον κόσμο γύρω','At an event, the crowd all around'],
['greece-sign',1.333,'50% 50%','Η παρέα','The company','Δρόμοι της Κορέας, μετά την παράσταση','Streets of Korea, after the show'],
['formation',0.562,'50% 40%','Στοίχιση','Lining up','Λίγο πριν ξεκινήσουμε','Just before we start'],
['parade',0.750,'45% 50%','Με το λάβαρό μας','With our banner','Παρέλαση των ομίλων','The parade of the groups'],
['lights',1.541,'25% 50%','Κάτω από τα φώτα','Under the lights','Χορός μέχρι αργά','Dancing into the night']
];

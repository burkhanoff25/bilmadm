const TYPES={kvartira:"Kvartiralar",villa:"Hovuzli villalar",kulba:"Kulbalar",dengiz:"Dengiz bo'yi",uy:"Uylar"};
const AMEN=["Wi-Fi","Oshxona","Konditsioner","Avtoturargoh","Hovuz","Kir yuvish mashinasi","Televizor","Kamin","Ish stoli","Nonushta"];
// Xona fotolari: har bir uy galereyasi shulardan to'ldiriladi
const ROOMS={
  live:[22,33,37,21,20,23,34,39,24,27,25], cosy:[30,32,34],
  bed:[0,8,1,11,4,12,13,7], warm:[15,1,13,0],
  kit:[60,62,64,67,69,70,73,74,75,77,79,63,65,66,68,71,72,76,78,61],
  bath:[122,130,137,121,128,129,124,127,132,133,134,138,131,126,136]
};
// foto, sarlavha, shahar, tur, mehmon, xona, yotoq, narx ($), baho, sharhlar, mezbon
const SEED=[
[101,"Oq minimalist villa","Ibiza, Ispaniya","villa",6,3,4,310,4.97,142,"Lucia"],
[22,"Yorug' skandinav kvartira","Kopengagen, Daniya","kvartira",3,1,2,124,4.88,217,"Freja"],
[80,"O'rmondagi uchburchak kulba","Portlend, AQSH","kulba",4,2,2,168,4.96,389,"Emily"],
[156,"Rangli plyaj uychasi","Keyptaun, JAR","dengiz",2,1,1,79,4.81,96,"Thabo"],
[118,"Shishali zamonaviy villa","Marbelya, Ispaniya","villa",8,4,5,460,4.93,74,"Carlos"],
[55,"Katta maysazorli oq uy","Kork, Irlandiya","uy",7,4,5,195,4.9,88,"Aoife"],
[86,"Ko'l bo'yidagi tog' uyi","Lyutsern, Shveysariya","kulba",6,3,4,275,4.98,164,"Noah"],
[34,"G'ishtli loft","Berlin, Germaniya","kvartira",4,2,2,138,4.84,251,"Lena"],
[145,"Suv bo'yidagi oq qasr","Nassau, Bagama","dengiz",10,5,7,590,4.95,47,"Grace"],
[109,"Tosh villa va katta hovuz","Krit, Gretsiya","villa",8,4,6,340,4.94,121,"Nikos"],
[37,"Parketli keng kvartira","Vena, Avstriya","kvartira",4,2,3,149,4.91,183,"Anna"],
[88,"Shimol yog'dusi ostidagi kulba","Tromso, Norvegiya","kulba",4,2,3,229,4.99,302,"Ingrid"],
[58,"Fonuslar bilan yoritilgan uy","Asheville, AQSH","uy",8,4,5,245,4.92,109,"James"],
[103,"Moviy derazali oq hovli","Mikonos, Gretsiya","villa",5,2,3,285,4.89,133,"Eleni"],
[1,"Iliq ranglardagi dizayner studiya","Istanbul, Turkiya","kvartira",2,1,1,92,4.86,274,"Defne"],
[140,"Palmalar orasidagi qirg'oq uyi","Mayami, AQSH","dengiz",6,3,4,365,4.87,81,"Sofia"],
[91,"Yog'och kulba va ayvon","Gatlinburg, AQSH","kulba",5,2,3,142,4.93,226,"William"],
[119,"Kechki chiroqli hovuzli uy","Algarvi, Portugaliya","villa",7,4,5,330,4.9,92,"Tiago"],
[24,"Panoramali zamonaviy kvartira","Chikago, AQSH","kvartira",4,2,2,176,4.79,148,"Olivia"],
[56,"Ayvonli oilaviy uy","Denver, AQSH","uy",9,5,6,220,4.85,67,"Michael"],
[107,"Cheksiz hovuzli bungalo","Maldiv orollari","dengiz",2,1,1,720,4.98,58,"Aminath"],
[95,"Suv ustidagi tomi qamish uy","Mazuriya, Polsha","kulba",4,2,3,118,4.82,54,"Zofia"],
[4,"Shahar manzarali yotoqxona","Singapur","kvartira",2,1,1,158,4.88,195,"Wei"],
[100,"Arkali ispancha villa","Santa-Barbara, AQSH","villa",10,5,7,540,4.91,63,"Isabella"],
[83,"Kuzgi vodiydagi kulba","Banf, Kanada","kulba",4,2,2,187,4.95,139,"Liam"],
[25,"Ko'k devorli shinam kvartira","Lissabon, Portugaliya","kvartira",3,1,2,98,4.83,261,"Beatriz"],
[143,"Eski baliqchilar uyi","Kadakes, Ispaniya","dengiz",4,2,3,172,4.89,118,"Marc"],
[59,"Bog' ichidagi sokin uy","Sharlott, AQSH","uy",6,3,4,165,4.87,72,"Ava"],
[116,"Tepalikdagi hovuzli villa","Pxuket, Tailand","villa",6,3,4,255,4.92,156,"Niran"],
[32,"Kutubxonali klassik kvartira","London, Buyuk Britaniya","kvartira",5,2,3,238,4.9,204,"Charlotte"],
[87,"Qorli cho'qqidagi mitti kulba","Tirol, Avstriya","kulba",2,1,1,134,4.94,87,"Lukas"],
[105,"Tropik hovuzli bungalolar","Punta-Kana, Dominikana","dengiz",4,2,2,210,4.78,169,"Camila"],
[53,"G'ishtli kub uy","Gent, Belgiya","uy",5,3,3,159,4.84,45,"Emma"],
[104,"Palmali kechki bog'","Marokash, Marokash","villa",8,4,5,235,4.93,111,"Yasmine"],
[13,"Yog'och bezakli kapsula xona","Tokio, Yaponiya","kvartira",2,1,1,112,4.95,342,"Haruto"],
[57,"Fahverk uslubidagi uy","Bavariya, Germaniya","kulba",7,3,5,214,4.91,79,"Maximilian"],
[112,"Tropik bog'li qasr","Palm-Bich, AQSH","villa",12,6,8,890,4.97,31,"Victoria"],
[20,"Bog'ga chiqadigan oq kvartira","Stokgolm, Shvetsiya","kvartira",4,2,2,155,4.86,128,"Elsa"],
[54,"Oq zamonaviy uy","Utrext, Niderlandiya","uy",6,3,4,189,4.88,59,"Daan"],
[43,"Vodiy manzarali jakuzi","Ostin, AQSH","villa",6,3,4,298,4.9,102,"Mason"],
[149,"Zumrad qirg'oqdagi uycha","Zanzibar, Tanzaniya","dengiz",3,1,2,88,4.8,64,"Juma"],
[21,"Kumushrang mehmonxonali kvartira","Toronto, Kanada","kvartira",4,2,2,143,4.82,176,"Chloe"],
[110,"Ichki hovuzli riad","Tunis, Tunis","villa",6,3,4,176,4.85,83,"Amira"],
[39,"Sariq kresloli studiya","Melburn, Avstraliya","kvartira",2,1,1,119,4.87,151,"Jack"]
].map(([photo,title,city,type,guests,rooms,beds,price,rate,reviews,host],i)=>{
  const cosy=type==='kulba',pick=(a,n)=>{const b=a.filter(x=>x!==photo);return b[n%b.length]};
  const photos=[photo,pick(cosy?ROOMS.cosy:ROOMS.live,i),pick(cosy?ROOMS.warm:ROOMS.bed,i),pick(ROOMS.kit,i),pick(ROOMS.bath,i)].map(n=>`images/${String(n).padStart(3,'0')}.jpg`);
  const am=[0,1,...(cosy?[3,7]:[2,6]),...(type==='villa'||[105,107].includes(photo)?[4]:[]),...(guests>5?[3,5]:[8]),...(i%4===0?[9]:[])];
  const text={kvartira:"Shahar markaziga yaqin, yorug' va tartibli kvartira. Kafelar, do'konlar va jamoat transporti piyoda masofada.",villa:"Hovuz, keng terassa va quyoshda dam olish joyi butunlay sizniki. Oila yoki do'stlar davrasi uchun qulay.",kulba:"Tabiat qo'ynidagi sokin kulba. Ertalab toza havo va piyoda yo'llar, kechqurun iliq xona sizni kutadi.",dengiz:"Uyg'onib, darrov suv bo'yiga chiqasiz. Plyaj yaqin, kechqurun quyosh botishini shu yerdan tomosha qilasiz.",uy:"Oilaviy dam olish uchun keng uy: katta oshxona, tinch ko'cha va o'z hovlingiz bor."}[type];
  return{id:i+1,title,city,type,guests,rooms,beds,price,rate,reviews,host,photos,am:[...new Set(am)].map(k=>AMEN[k]),text};
});
if(typeof module!=='undefined')module.exports={SEED};

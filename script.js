const offers = [
 {id:1,shop:"بوتيك الأناقة",title:"تخفيضات الأزياء الصيفية",city:"صلالة",category:"الأزياء",discount:50,price:"9.900",old:"19.900",emoji:"👗",bg:"#f9e8e3",desc:"خصم على تشكيلة مختارة من الملابس."},
 {id:2,shop:"تقنية بلس",title:"سماعات لاسلكية",city:"مسقط",category:"الإلكترونيات",discount:30,price:"14.900",old:"21.000",emoji:"🎧",bg:"#e6edfa",desc:"استمتع بصوت واضح طوال اليوم."},
 {id:3,shop:"بيت وراحة",title:"مستلزمات المنزل",city:"صلالة",category:"المنزل",discount:40,price:"5.400",old:"9.000",emoji:"🪴",bg:"#e6f0e3",desc:"لمسات بسيطة لتجديد منزلك."},
 {id:4,shop:"لمسة جمال",title:"مجموعة العناية بالبشرة",city:"صحار",category:"الجمال",discount:60,price:"7.500",old:"18.750",emoji:"🧴",bg:"#f4e6f3",desc:"عناية يومية ضمن عرض محدود."},
 {id:5,shop:"سوق الطازج",title:"سلة منتجات مختارة",city:"نزوى",category:"الأغذية",discount:20,price:"3.200",old:"4.000",emoji:"🛒",bg:"#f7efd9",desc:"وفر على احتياجاتك اليومية."},
 {id:6,shop:"ستايل ستور",title:"أحذية رياضية",city:"مسقط",category:"الأزياء",discount:45,price:"12.000",old:"21.800",emoji:"👟",bg:"#e8e9e8",desc:"موديلات مختارة بسعر مميز."}
];
const grid=document.getElementById("offerGrid");
const search=document.getElementById("searchInput");
const city=document.getElementById("cityFilter");
const category=document.getElementById("categoryFilter");
const discount=document.getElementById("discountFilter");
function render(){
 const term=search.value.trim().toLowerCase();
 const min=Number(discount.value);
 const filtered=offers.filter(o=>(!term||(o.shop+" "+o.title+" "+o.category).toLowerCase().includes(term))&&(!city.value||o.city===city.value)&&(!category.value||o.category===category.value)&&o.discount>=min);
 document.getElementById("resultCount").textContent=`نعرض ${filtered.length} ${filtered.length===1?"عرض":"عروض"}`;
 document.getElementById("emptyState").hidden=filtered.length!==0;
 grid.innerHTML=filtered.map(o=>`<article class="offer-card">
 <div class="offer-visual" style="background:${o.bg}"><span class="emoji">${o.emoji}</span><span class="discount">خصم ${o.discount}%</span></div>
 <div class="offer-info"><div class="offer-meta"><span>${o.shop}</span><span>📍 ${o.city}</span></div>
 <h3>${o.title}</h3><p>${o.desc}</p><div class="offer-bottom"><div><span class="price">${o.price} ر.ع</span><span class="old-price">${o.old} ر.ع</span></div><a class="details" href="mailto:hello@example.com?subject=${encodeURIComponent("استفسار عن "+o.title)}">تفاصيل العرض ←</a></div></div></article>`).join("");
}
[search,city,category,discount].forEach(el=>el.addEventListener("input",render));
render();

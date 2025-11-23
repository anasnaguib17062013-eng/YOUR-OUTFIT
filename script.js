function generate() {
  let hair = document.getElementById("hair").value;
  let skin = document.getElementById("skin").value;
  let clothes = document.getElementById("clothes").value;
  let age = document.getElementById("age").value;
  let event = document.getElementById("event").value;

  let outfit = `
    <h2>نتيجة اللوك:</h2>
    <p>بما إن شعرك <b>${hair}</b> وبشرتك <b>${skin}</b> وسنك <b>${age}</b>، 
    وللمناسبة: <b>${event}</b>…</p>
    <p>فالأنسب ليك النهارده بناءً على الهدوم اللي عندك هو:</p>
    <p><b>${suggestOutfit(event)}</b></p>
  `;

  document.getElementById("result").innerHTML = outfit;
}

function suggestOutfit(event) {
  if (event === "خروجة") return "تيشيرت فاتح + جينز غامق + كوتشي أبيض أو أزرق. ستايل كاجوال بسيط.";
  if (event === "Gym") return "شورت أسود + تيشيرت سبورت + كوتشي رياضي.";
  if (event === "مدرسة") return "تيشيرت سادة + كارديجان لو موجود + بنطلون مريح.";
  if (event === "ديت") return "قميص فاتح + بنطلون خامة كويسة + كوتشي نظيف.";
  if (event === "فرح / بوفيه") return "قميص أبيض + بدلة لو عندك أو بنطلون شيك.";
  if (event === "تصوير / فوتوشوت") return "لون واحد Monochrome + أكسسوارات خفيفة.";
  return "ستايل مناسب.";
}
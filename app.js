// Memorable Passphrase Generator — 100% client-side, uses Web Crypto for secure randomness.
const WORDS = ["able","acid","amber","apple","arch","arrow","autumn","badge","baker","bamboo",
"banjo","basil","beacon","bishop","blaze","bloom","bramble","brave","breeze","bridge","bronze",
"brook","cabin","cactus","candle","canyon","carbon","cedar","cherry","cipher","cliff","clover",
"cobalt","comet","copper","coral","cosmic","cotton","cricket","crimson","crystal","dapper","dawn",
"delta","denim","desert","diamond","dolphin","dragon","dusk","eagle","ember","emerald","falcon",
"feather","fern","flame","flint","forest","fox","frost","galaxy","garnet","ginger","glacier",
"granite","grove","harbor","hazel","heron","hickory","honey","hunter","indigo","ivory","jade",
"jasper","juniper","kettle","lagoon","lantern","ledger","lemon","lichen","lilac","lotus","lunar",
"maple","marble","meadow","meteor","mint","misty","mocha","monarch","mossy","nectar","nimbus",
"noble","oasis","ocean","olive","onyx","opal","orbit","otter","oyster","panther","pebble","pewter",
"pine","pixel","plum","poppy","prairie","pulse","quartz","quiet","quill","raven","reef","river",
"robin","rowan","rustic","sable","saffron","sage","sandy","sapphire","scarlet","shadow","silver",
"slate","solar","spruce","stone","storm","summit","sunny","swift","tango","teal","thistle","thunder",
"timber","topaz","tulip","tundra","ultra","umber","valley","velvet","vine","violet","walnut","willow",
"winter","wisp","wolf","yonder","zephyr","zinc"];

const $ = (id) => document.getElementById(id);
const result = $("result"), strength = $("strength");

function secureInt(max){
  // uniform random integer in [0, max) via Web Crypto
  const arr = new Uint32Array(1);
  const limit = Math.floor(0xFFFFFFFF / max) * max;
  let x;
  do { crypto.getRandomValues(arr); x = arr[0]; } while (x >= limit);
  return x % max;
}

function generate(){
  const n = parseInt($("words").value, 10);
  const sep = $("sep").value;
  const cap = $("cap").checked;
  const num = $("num").checked;
  const picks = [];
  for (let i = 0; i < n; i++){
    let w = WORDS[secureInt(WORDS.length)];
    if (cap) w = w.charAt(0).toUpperCase() + w.slice(1);
    picks.push(w);
  }
  let phrase = picks.join(sep);
  if (num) phrase += sep + secureInt(100);
  result.textContent = phrase;
  // entropy estimate: log2(listSize) per word + ~6.6 bits if number appended
  const bits = Math.round(n * Math.log2(WORDS.length) + (num ? Math.log2(100) : 0));
  let label = bits < 36 ? "fair" : bits < 50 ? "good" : bits < 64 ? "strong" : "very strong";
  strength.textContent = `≈ ${bits} bits of entropy — ${label}`;
}

function copy(){
  navigator.clipboard.writeText(result.textContent).then(() => {
    const btn = $("copy"); const t = btn.textContent;
    btn.textContent = "Copied ✓"; setTimeout(() => btn.textContent = t, 1200);
  }).catch(() => {});
}

$("generate").addEventListener("click", generate);
$("copy").addEventListener("click", copy);
$("words").addEventListener("input", () => { $("wordsVal").textContent = $("words").value; generate(); });
["sep","cap","num"].forEach(id => $(id).addEventListener("change", generate));

generate(); // initial passphrase on load

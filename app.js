async function btc(){
  let r = await fetch("https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd");
  let d = await r.json();
  document.getElementById("btc").innerText = "$" + d.bitcoin.usd;
}

async function fear(){
  let r = await fetch("https://api.alternative.me/fng/");
  let d = await r.json();
  let v = d.data[0].value;

  document.getElementById("fear").innerText = v;

  document.getElementById("b").innerText =
    v < 10 ? 9 : v < 20 ? 6 : 0;
}

async function mvrv(){
  let r = await fetch("https://btc.seanzhao.ai/");
  let t = await r.text();
  let m = t.match(/([0-9]+\.[0-9]+)/);
  let v = m ? parseFloat(m[1]) : 1;

  document.getElementById("mvrv").innerText = v;

  document.getElementById("c").innerText =
    v < 1 ? 17 : v < 1.2 ? 8 : 0;
}

function update(){
  btc();
  fear();
  mvrv();
}

update();
setInterval(update, 60000);
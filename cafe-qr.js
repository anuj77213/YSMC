/* QR se aaye order ki pehchaan (HMAC signature). Website aur counter dono yahi use karte hain. */
window.CQ={
  hex:function(b){return Array.prototype.map.call(new Uint8Array(b),function(x){return("0"+x.toString(16)).slice(-2)}).join("")},
  msg:function(o){return[o.id,o.table||"",o.total].join("|")},
  sign:function(key,msg){
    try{
      var s=window.crypto&&crypto.subtle;if(!s||!key)return Promise.resolve("");
      var e=new TextEncoder();
      return s.importKey("raw",e.encode(key),{name:"HMAC",hash:"SHA-256"},false,["sign"])
        .then(function(k){return s.sign("HMAC",k,e.encode(msg))})
        .then(function(b){return CQ.hex(b).slice(0,24)})
        .catch(function(){return""});
    }catch(x){return Promise.resolve("")}
  }
};

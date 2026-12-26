
/* qrcode-generator 1.4.4 (MIT) — inlined so the single exported file needs no asset files */
/**
 * Minified by jsDelivr using Terser v5.37.0.
 * Original file: /npm/qrcode-generator@1.4.4/qrcode.js
 *
 * Do NOT use SRI with dynamically generated files! More information: https://www.jsdelivr.com/using-sri-with-dynamic-files
 */
var qrcode=function(){var t=function(t,r){var e=t,n=g[r],o=null,i=0,a=null,u=[],f={},c=function(t,r){o=function(t){for(var r=new Array(t),e=0;e<t;e+=1){r[e]=new Array(t);for(var n=0;n<t;n+=1)r[e][n]=null}return r}(i=4*e+17),l(0,0),l(i-7,0),l(0,i-7),s(),h(),d(t,r),e>=7&&v(t),null==a&&(a=p(e,n,u)),w(a,r)},l=function(t,r){for(var e=-1;e<=7;e+=1)if(!(t+e<=-1||i<=t+e))for(var n=-1;n<=7;n+=1)r+n<=-1||i<=r+n||(o[t+e][r+n]=0<=e&&e<=6&&(0==n||6==n)||0<=n&&n<=6&&(0==e||6==e)||2<=e&&e<=4&&2<=n&&n<=4)},h=function(){for(var t=8;t<i-8;t+=1)null==o[t][6]&&(o[t][6]=t%2==0);for(var r=8;r<i-8;r+=1)null==o[6][r]&&(o[6][r]=r%2==0)},s=function(){for(var t=B.getPatternPosition(e),r=0;r<t.length;r+=1)for(var n=0;n<t.length;n+=1){var i=t[r],a=t[n];if(null==o[i][a])for(var u=-2;u<=2;u+=1)for(var f=-2;f<=2;f+=1)o[i+u][a+f]=-2==u||2==u||-2==f||2==f||0==u&&0==f}},v=function(t){for(var r=B.getBCHTypeNumber(e),n=0;n<18;n+=1){var a=!t&&1==(r>>n&1);o[Math.floor(n/3)][n%3+i-8-3]=a}for(n=0;n<18;n+=1){a=!t&&1==(r>>n&1);o[n%3+i-8-3][Math.floor(n/3)]=a}},d=function(t,r){for(var e=n<<3|r,a=B.getBCHTypeInfo(e),u=0;u<15;u+=1){var f=!t&&1==(a>>u&1);u<6?o[u][8]=f:u<8?o[u+1][8]=f:o[i-15+u][8]=f}for(u=0;u<15;u+=1){f=!t&&1==(a>>u&1);u<8?o[8][i-u-1]=f:u<9?o[8][15-u-1+1]=f:o[8][15-u-1]=f}o[i-8][8]=!t},w=function(t,r){for(var e=-1,n=i-1,a=7,u=0,f=B.getMaskFunction(r),c=i-1;c>0;c-=2)for(6==c&&(c-=1);;){for(var g=0;g<2;g+=1)if(null==o[n][c-g]){var l=!1;u<t.length&&(l=1==(t[u]>>>a&1)),f(n,c-g)&&(l=!l),o[n][c-g]=l,-1==(a-=1)&&(u+=1,a=7)}if((n+=e)<0||i<=n){n-=e,e=-e;break}}},p=function(t,r,e){for(var n=A.getRSBlocks(t,r),o=b(),i=0;i<e.length;i+=1){var a=e[i];o.put(a.getMode(),4),o.put(a.getLength(),B.getLengthInBits(a.getMode(),t)),a.write(o)}var u=0;for(i=0;i<n.length;i+=1)u+=n[i].dataCount;if(o.getLengthInBits()>8*u)throw"code length overflow. ("+o.getLengthInBits()+">"+8*u+")";for(o.getLengthInBits()+4<=8*u&&o.put(0,4);o.getLengthInBits()%8!=0;)o.putBit(!1);for(;!(o.getLengthInBits()>=8*u||(o.put(236,8),o.getLengthInBits()>=8*u));)o.put(17,8);return function(t,r){for(var e=0,n=0,o=0,i=new Array(r.length),a=new Array(r.length),u=0;u<r.length;u+=1){var f=r[u].dataCount,c=r[u].totalCount-f;n=Math.max(n,f),o=Math.max(o,c),i[u]=new Array(f);for(var g=0;g<i[u].length;g+=1)i[u][g]=255&t.getBuffer()[g+e];e+=f;var l=B.getErrorCorrectPolynomial(c),h=k(i[u],l.getLength()-1).mod(l);for(a[u]=new Array(l.getLength()-1),g=0;g<a[u].length;g+=1){var s=g+h.getLength()-a[u].length;a[u][g]=s>=0?h.getAt(s):0}}var v=0;for(g=0;g<r.length;g+=1)v+=r[g].totalCount;var d=new Array(v),w=0;for(g=0;g<n;g+=1)for(u=0;u<r.length;u+=1)g<i[u].length&&(d[w]=i[u][g],w+=1);for(g=0;g<o;g+=1)for(u=0;u<r.length;u+=1)g<a[u].length&&(d[w]=a[u][g],w+=1);return d}(o,n)};f.addData=function(t,r){var e=null;switch(r=r||"Byte"){case"Numeric":e=M(t);break;case"Alphanumeric":e=x(t);break;case"Byte":e=m(t);break;case"Kanji":e=L(t);break;default:throw"mode:"+r}u.push(e),a=null},f.isDark=function(t,r){if(t<0||i<=t||r<0||i<=r)throw t+","+r;return o[t][r]},f.getModuleCount=function(){return i},f.make=function(){if(e<1){for(var t=1;t<40;t++){for(var r=A.getRSBlocks(t,n),o=b(),i=0;i<u.length;i++){var a=u[i];o.put(a.getMode(),4),o.put(a.getLength(),B.getLengthInBits(a.getMode(),t)),a.write(o)}var g=0;for(i=0;i<r.length;i++)g+=r[i].dataCount;if(o.getLengthInBits()<=8*g)break}e=t}c(!1,function(){for(var t=0,r=0,e=0;e<8;e+=1){c(!0,e);var n=B.getLostPoint(f);(0==e||t>n)&&(t=n,r=e)}return r}())},f.createTableTag=function(t,r){t=t||2;var e="";e+='<table style="',e+=" border-width: 0px; border-style: none;",e+=" border-collapse: collapse;",e+=" padding: 0px; margin: "+(r=void 0===r?4*t:r)+"px;",e+='">',e+="<tbody>";for(var n=0;n<f.getModuleCount();n+=1){e+="<tr>";for(var o=0;o<f.getModuleCount();o+=1)e+='<td style="',e+=" border-width: 0px; border-style: none;",e+=" border-collapse: collapse;",e+=" padding: 0px; margin: 0px;",e+=" width: "+t+"px;",e+=" height: "+t+"px;",e+=" background-color: ",e+=f.isDark(n,o)?"#000000":"#ffffff",e+=";",e+='"/>';e+="</tr>"}return e+="</tbody>",e+="</table>"},f.createSvgTag=function(t,r,e,n){var o={};"object"==typeof arguments[0]&&(t=(o=arguments[0]).cellSize,r=o.margin,e=o.alt,n=o.title),t=t||2,r=void 0===r?4*t:r,(e="string"==typeof e?{text:e}:e||{}).text=e.text||null,e.id=e.text?e.id||"qrcode-description":null,(n="string"==typeof n?{text:n}:n||{}).text=n.text||null,n.id=n.text?n.id||"qrcode-title":null;var i,a,u,c,g=f.getModuleCount()*t+2*r,l="";for(c="l"+t+",0 0,"+t+" -"+t+",0 0,-"+t+"z ",l+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',l+=o.scalable?"":' width="'+g+'px" height="'+g+'px"',l+=' viewBox="0 0 '+g+" "+g+'" ',l+=' preserveAspectRatio="xMinYMin meet"',l+=n.text||e.text?' role="img" aria-labelledby="'+y([n.id,e.id].join(" ").trim())+'"':"",l+=">",l+=n.text?'<title id="'+y(n.id)+'">'+y(n.text)+"</title>":"",l+=e.text?'<description id="'+y(e.id)+'">'+y(e.text)+"</description>":"",l+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',l+='<path d="',a=0;a<f.getModuleCount();a+=1)for(u=a*t+r,i=0;i<f.getModuleCount();i+=1)f.isDark(a,i)&&(l+="M"+(i*t+r)+","+u+c);return l+='" stroke="transparent" fill="black"/>',l+="</svg>"},f.createDataURL=function(t,r){t=t||2,r=void 0===r?4*t:r;var e=f.getModuleCount()*t+2*r,n=r,o=e-r;return I(e,e,(function(r,e){if(n<=r&&r<o&&n<=e&&e<o){var i=Math.floor((r-n)/t),a=Math.floor((e-n)/t);return f.isDark(a,i)?0:1}return 1}))},f.createImgTag=function(t,r,e){t=t||2,r=void 0===r?4*t:r;var n=f.getModuleCount()*t+2*r,o="";return o+="<img",o+=' src="',o+=f.createDataURL(t,r),o+='"',o+=' width="',o+=n,o+='"',o+=' height="',o+=n,o+='"',e&&(o+=' alt="',o+=y(e),o+='"'),o+="/>"};var y=function(t){for(var r="",e=0;e<t.length;e+=1){var n=t.charAt(e);switch(n){case"<":r+="&lt;";break;case">":r+="&gt;";break;case"&":r+="&amp;";break;case'"':r+="&quot;";break;default:r+=n}}return r};return f.createASCII=function(t,r){if((t=t||1)<2)return function(t){t=void 0===t?2:t;var r,e,n,o,i,a=1*f.getModuleCount()+2*t,u=t,c=a-t,g={"██":"█","█ ":"▀"," █":"▄","  ":" "},l={"██":"▀","█ ":"▀"," █":" ","  ":" "},h="";for(r=0;r<a;r+=2){for(n=Math.floor((r-u)/1),o=Math.floor((r+1-u)/1),e=0;e<a;e+=1)i="█",u<=e&&e<c&&u<=r&&r<c&&f.isDark(n,Math.floor((e-u)/1))&&(i=" "),u<=e&&e<c&&u<=r+1&&r+1<c&&f.isDark(o,Math.floor((e-u)/1))?i+=" ":i+="█",h+=t<1&&r+1>=c?l[i]:g[i];h+="\n"}return a%2&&t>0?h.substring(0,h.length-a-1)+Array(a+1).join("▀"):h.substring(0,h.length-1)}(r);t-=1,r=void 0===r?2*t:r;var e,n,o,i,a=f.getModuleCount()*t+2*r,u=r,c=a-r,g=Array(t+1).join("██"),l=Array(t+1).join("  "),h="",s="";for(e=0;e<a;e+=1){for(o=Math.floor((e-u)/t),s="",n=0;n<a;n+=1)i=1,u<=n&&n<c&&u<=e&&e<c&&f.isDark(o,Math.floor((n-u)/t))&&(i=0),s+=i?g:l;for(o=0;o<t;o+=1)h+=s+"\n"}return h.substring(0,h.length-1)},f.renderTo2dContext=function(t,r){r=r||2;for(var e=f.getModuleCount(),n=0;n<e;n++)for(var o=0;o<e;o++)t.fillStyle=f.isDark(n,o)?"black":"white",t.fillRect(n*r,o*r,r,r)},f};t.stringToBytes=(t.stringToBytesFuncs={default:function(t){for(var r=[],e=0;e<t.length;e+=1){var n=t.charCodeAt(e);r.push(255&n)}return r}}).default,t.createStringToBytes=function(t,r){var e=function(){for(var e=S(t),n=function(){var t=e.read();if(-1==t)throw"eof";return t},o=0,i={};;){var a=e.read();if(-1==a)break;var u=n(),f=n()<<8|n();i[String.fromCharCode(a<<8|u)]=f,o+=1}if(o!=r)throw o+" != "+r;return i}(),n="?".charCodeAt(0);return function(t){for(var r=[],o=0;o<t.length;o+=1){var i=t.charCodeAt(o);if(i<128)r.push(i);else{var a=e[t.charAt(o)];"number"==typeof a?(255&a)==a?r.push(a):(r.push(a>>>8),r.push(255&a)):r.push(n)}}return r}};var r,e,n,o,i,a=1,u=2,f=4,c=8,g={L:1,M:0,Q:3,H:2},l=0,h=1,s=2,v=3,d=4,w=5,p=6,y=7,B=(r=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],e=1335,n=7973,i=function(t){for(var r=0;0!=t;)r+=1,t>>>=1;return r},(o={}).getBCHTypeInfo=function(t){for(var r=t<<10;i(r)-i(e)>=0;)r^=e<<i(r)-i(e);return 21522^(t<<10|r)},o.getBCHTypeNumber=function(t){for(var r=t<<12;i(r)-i(n)>=0;)r^=n<<i(r)-i(n);return t<<12|r},o.getPatternPosition=function(t){return r[t-1]},o.getMaskFunction=function(t){switch(t){case l:return function(t,r){return(t+r)%2==0};case h:return function(t,r){return t%2==0};case s:return function(t,r){return r%3==0};case v:return function(t,r){return(t+r)%3==0};case d:return function(t,r){return(Math.floor(t/2)+Math.floor(r/3))%2==0};case w:return function(t,r){return t*r%2+t*r%3==0};case p:return function(t,r){return(t*r%2+t*r%3)%2==0};case y:return function(t,r){return(t*r%3+(t+r)%2)%2==0};default:throw"bad maskPattern:"+t}},o.getErrorCorrectPolynomial=function(t){for(var r=k([1],0),e=0;e<t;e+=1)r=r.multiply(k([1,C.gexp(e)],0));return r},o.getLengthInBits=function(t,r){if(1<=r&&r<10)switch(t){case a:return 10;case u:return 9;case f:case c:return 8;default:throw"mode:"+t}else if(r<27)switch(t){case a:return 12;case u:return 11;case f:return 16;case c:return 10;default:throw"mode:"+t}else{if(!(r<41))throw"type:"+r;switch(t){case a:return 14;case u:return 13;case f:return 16;case c:return 12;default:throw"mode:"+t}}},o.getLostPoint=function(t){for(var r=t.getModuleCount(),e=0,n=0;n<r;n+=1)for(var o=0;o<r;o+=1){for(var i=0,a=t.isDark(n,o),u=-1;u<=1;u+=1)if(!(n+u<0||r<=n+u))for(var f=-1;f<=1;f+=1)o+f<0||r<=o+f||0==u&&0==f||a==t.isDark(n+u,o+f)&&(i+=1);i>5&&(e+=3+i-5)}for(n=0;n<r-1;n+=1)for(o=0;o<r-1;o+=1){var c=0;t.isDark(n,o)&&(c+=1),t.isDark(n+1,o)&&(c+=1),t.isDark(n,o+1)&&(c+=1),t.isDark(n+1,o+1)&&(c+=1),0!=c&&4!=c||(e+=3)}for(n=0;n<r;n+=1)for(o=0;o<r-6;o+=1)t.isDark(n,o)&&!t.isDark(n,o+1)&&t.isDark(n,o+2)&&t.isDark(n,o+3)&&t.isDark(n,o+4)&&!t.isDark(n,o+5)&&t.isDark(n,o+6)&&(e+=40);for(o=0;o<r;o+=1)for(n=0;n<r-6;n+=1)t.isDark(n,o)&&!t.isDark(n+1,o)&&t.isDark(n+2,o)&&t.isDark(n+3,o)&&t.isDark(n+4,o)&&!t.isDark(n+5,o)&&t.isDark(n+6,o)&&(e+=40);var g=0;for(o=0;o<r;o+=1)for(n=0;n<r;n+=1)t.isDark(n,o)&&(g+=1);return e+=Math.abs(100*g/r/r-50)/5*10},o),C=function(){for(var t=new Array(256),r=new Array(256),e=0;e<8;e+=1)t[e]=1<<e;for(e=8;e<256;e+=1)t[e]=t[e-4]^t[e-5]^t[e-6]^t[e-8];for(e=0;e<255;e+=1)r[t[e]]=e;var n={glog:function(t){if(t<1)throw"glog("+t+")";return r[t]},gexp:function(r){for(;r<0;)r+=255;for(;r>=256;)r-=255;return t[r]}};return n}();function k(t,r){if(void 0===t.length)throw t.length+"/"+r;var e=function(){for(var e=0;e<t.length&&0==t[e];)e+=1;for(var n=new Array(t.length-e+r),o=0;o<t.length-e;o+=1)n[o]=t[o+e];return n}(),n={getAt:function(t){return e[t]},getLength:function(){return e.length},multiply:function(t){for(var r=new Array(n.getLength()+t.getLength()-1),e=0;e<n.getLength();e+=1)for(var o=0;o<t.getLength();o+=1)r[e+o]^=C.gexp(C.glog(n.getAt(e))+C.glog(t.getAt(o)));return k(r,0)},mod:function(t){if(n.getLength()-t.getLength()<0)return n;for(var r=C.glog(n.getAt(0))-C.glog(t.getAt(0)),e=new Array(n.getLength()),o=0;o<n.getLength();o+=1)e[o]=n.getAt(o);for(o=0;o<t.getLength();o+=1)e[o]^=C.gexp(C.glog(t.getAt(o))+r);return k(e,0).mod(t)}};return n}var A=function(){var t=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],r=function(t,r){var e={};return e.totalCount=t,e.dataCount=r,e},e={};return e.getRSBlocks=function(e,n){var o=function(r,e){switch(e){case g.L:return t[4*(r-1)+0];case g.M:return t[4*(r-1)+1];case g.Q:return t[4*(r-1)+2];case g.H:return t[4*(r-1)+3];default:return}}(e,n);if(void 0===o)throw"bad rs block @ typeNumber:"+e+"/errorCorrectionLevel:"+n;for(var i=o.length/3,a=[],u=0;u<i;u+=1)for(var f=o[3*u+0],c=o[3*u+1],l=o[3*u+2],h=0;h<f;h+=1)a.push(r(c,l));return a},e}(),b=function(){var t=[],r=0,e={getBuffer:function(){return t},getAt:function(r){var e=Math.floor(r/8);return 1==(t[e]>>>7-r%8&1)},put:function(t,r){for(var n=0;n<r;n+=1)e.putBit(1==(t>>>r-n-1&1))},getLengthInBits:function(){return r},putBit:function(e){var n=Math.floor(r/8);t.length<=n&&t.push(0),e&&(t[n]|=128>>>r%8),r+=1}};return e},M=function(t){var r=a,e=t,n={getMode:function(){return r},getLength:function(t){return e.length},write:function(t){for(var r=e,n=0;n+2<r.length;)t.put(o(r.substring(n,n+3)),10),n+=3;n<r.length&&(r.length-n==1?t.put(o(r.substring(n,n+1)),4):r.length-n==2&&t.put(o(r.substring(n,n+2)),7))}},o=function(t){for(var r=0,e=0;e<t.length;e+=1)r=10*r+i(t.charAt(e));return r},i=function(t){if("0"<=t&&t<="9")return t.charCodeAt(0)-"0".charCodeAt(0);throw"illegal char :"+t};return n},x=function(t){var r=u,e=t,n={getMode:function(){return r},getLength:function(t){return e.length},write:function(t){for(var r=e,n=0;n+1<r.length;)t.put(45*o(r.charAt(n))+o(r.charAt(n+1)),11),n+=2;n<r.length&&t.put(o(r.charAt(n)),6)}},o=function(t){if("0"<=t&&t<="9")return t.charCodeAt(0)-"0".charCodeAt(0);if("A"<=t&&t<="Z")return t.charCodeAt(0)-"A".charCodeAt(0)+10;switch(t){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+t}};return n},m=function(r){var e=f,n=t.stringToBytes(r),o={getMode:function(){return e},getLength:function(t){return n.length},write:function(t){for(var r=0;r<n.length;r+=1)t.put(n[r],8)}};return o},L=function(r){var e=c,n=t.stringToBytesFuncs.SJIS;if(!n)throw"sjis not supported.";!function(){var t=n("友");if(2!=t.length||38726!=(t[0]<<8|t[1]))throw"sjis not supported."}();var o=n(r),i={getMode:function(){return e},getLength:function(t){return~~(o.length/2)},write:function(t){for(var r=o,e=0;e+1<r.length;){var n=(255&r[e])<<8|255&r[e+1];if(33088<=n&&n<=40956)n-=33088;else{if(!(57408<=n&&n<=60351))throw"illegal char at "+(e+1)+"/"+n;n-=49472}n=192*(n>>>8&255)+(255&n),t.put(n,13),e+=2}if(e<r.length)throw"illegal char at "+(e+1)}};return i},D=function(){var t=[],r={writeByte:function(r){t.push(255&r)},writeShort:function(t){r.writeByte(t),r.writeByte(t>>>8)},writeBytes:function(t,e,n){e=e||0,n=n||t.length;for(var o=0;o<n;o+=1)r.writeByte(t[o+e])},writeString:function(t){for(var e=0;e<t.length;e+=1)r.writeByte(t.charCodeAt(e))},toByteArray:function(){return t},toString:function(){var r="";r+="[";for(var e=0;e<t.length;e+=1)e>0&&(r+=","),r+=t[e];return r+="]"}};return r},S=function(t){var r=t,e=0,n=0,o=0,i={read:function(){for(;o<8;){if(e>=r.length){if(0==o)return-1;throw"unexpected end of file./"+o}var t=r.charAt(e);if(e+=1,"="==t)return o=0,-1;t.match(/^\s$/)||(n=n<<6|a(t.charCodeAt(0)),o+=6)}var i=n>>>o-8&255;return o-=8,i}},a=function(t){if(65<=t&&t<=90)return t-65;if(97<=t&&t<=122)return t-97+26;if(48<=t&&t<=57)return t-48+52;if(43==t)return 62;if(47==t)return 63;throw"c:"+t};return i},I=function(t,r,e){for(var n=function(t,r){var e=t,n=r,o=new Array(t*r),i={setPixel:function(t,r,n){o[r*e+t]=n},write:function(t){t.writeString("GIF87a"),t.writeShort(e),t.writeShort(n),t.writeByte(128),t.writeByte(0),t.writeByte(0),t.writeByte(0),t.writeByte(0),t.writeByte(0),t.writeByte(255),t.writeByte(255),t.writeByte(255),t.writeString(","),t.writeShort(0),t.writeShort(0),t.writeShort(e),t.writeShort(n),t.writeByte(0);var r=a(2);t.writeByte(2);for(var o=0;r.length-o>255;)t.writeByte(255),t.writeBytes(r,o,255),o+=255;t.writeByte(r.length-o),t.writeBytes(r,o,r.length-o),t.writeByte(0),t.writeString(";")}},a=function(t){for(var r=1<<t,e=1+(1<<t),n=t+1,i=u(),a=0;a<r;a+=1)i.add(String.fromCharCode(a));i.add(String.fromCharCode(r)),i.add(String.fromCharCode(e));var f,c,g,l=D(),h=(f=l,c=0,g=0,{write:function(t,r){if(t>>>r!=0)throw"length over";for(;c+r>=8;)f.writeByte(255&(t<<c|g)),r-=8-c,t>>>=8-c,g=0,c=0;g|=t<<c,c+=r},flush:function(){c>0&&f.writeByte(g)}});h.write(r,n);var s=0,v=String.fromCharCode(o[s]);for(s+=1;s<o.length;){var d=String.fromCharCode(o[s]);s+=1,i.contains(v+d)?v+=d:(h.write(i.indexOf(v),n),i.size()<4095&&(i.size()==1<<n&&(n+=1),i.add(v+d)),v=d)}return h.write(i.indexOf(v),n),h.write(e,n),h.flush(),l.toByteArray()},u=function(){var t={},r=0,e={add:function(n){if(e.contains(n))throw"dup key:"+n;t[n]=r,r+=1},size:function(){return r},indexOf:function(r){return t[r]},contains:function(r){return void 0!==t[r]}};return e};return i}(t,r),o=0;o<r;o+=1)for(var i=0;i<t;i+=1)n.setPixel(i,o,e(i,o));var a=D();n.write(a);for(var u=function(){var t=0,r=0,e=0,n="",o={},i=function(t){n+=String.fromCharCode(a(63&t))},a=function(t){if(t<0);else{if(t<26)return 65+t;if(t<52)return t-26+97;if(t<62)return t-52+48;if(62==t)return 43;if(63==t)return 47}throw"n:"+t};return o.writeByte=function(n){for(t=t<<8|255&n,r+=8,e+=1;r>=6;)i(t>>>r-6),r-=6},o.flush=function(){if(r>0&&(i(t<<6-r),t=0,r=0),e%3!=0)for(var o=3-e%3,a=0;a<o;a+=1)n+="="},o.toString=function(){return n},o}(),f=a.toByteArray(),c=0;c<f.length;c+=1)u.writeByte(f[c]);return u.flush(),"data:image/gif;base64,"+u};return t}();qrcode.stringToBytesFuncs["UTF-8"]=function(t){return function(t){for(var r=[],e=0;e<t.length;e++){var n=t.charCodeAt(e);n<128?r.push(n):n<2048?r.push(192|n>>6,128|63&n):n<55296||n>=57344?r.push(224|n>>12,128|n>>6&63,128|63&n):(e++,n=65536+((1023&n)<<10|1023&t.charCodeAt(e)),r.push(240|n>>18,128|n>>12&63,128|n>>6&63,128|63&n))}return r}(t)},function(t){"function"==typeof define&&define.amd?define([],t):"object"==typeof exports&&(module.exports=t())}((function(){return qrcode}));
//# sourceMappingURL=/sm/26b4b0d0b1e283d6b3ec9857ac597d7a60c76ac17be1ef4c965f03086de426bb.map


/* jsQR (Apache-2.0) — inlined so the single exported file needs no asset files */
(function(e,t){typeof exports==`object`&&typeof module==`object`?module.exports=t():typeof define==`function`&&define.amd?define([],t):typeof exports==`object`?exports.jsQR=t():e.jsQR=t()})(typeof self<`u`?self:this,function(){return(function(e){var t={};function n(r){if(t[r])return t[r].exports;var i=t[r]={i:r,l:!1,exports:{}};return e[r].call(i.exports,i,i.exports,n),i.l=!0,i.exports}return n.m=e,n.c=t,n.d=function(e,t,r){n.o(e,t)||Object.defineProperty(e,t,{configurable:!1,enumerable:!0,get:r})},n.n=function(e){var t=e&&e.__esModule?function(){return e.default}:function(){return e};return n.d(t,`a`,t),t},n.o=function(e,t){return Object.prototype.hasOwnProperty.call(e,t)},n.p=``,n(n.s=3)})([(function(e,t,n){"use strict";Object.defineProperty(t,"__esModule",{value:!0}),t.BitMatrix=function(){function e(e,t){this.width=t,this.height=e.length/t,this.data=e}return e.createEmpty=function(t,n){return new e(new Uint8ClampedArray(t*n),t)},e.prototype.get=function(e,t){return e<0||e>=this.width||t<0||t>=this.height?!1:!!this.data[t*this.width+e]},e.prototype.set=function(e,t,n){this.data[t*this.width+e]=+!!n},e.prototype.setRegion=function(e,t,n,r,i){for(var a=t;a<t+r;a++)for(var o=e;o<e+n;o++)this.set(o,a,!!i)},e}()}),(function(e,t,n){"use strict";Object.defineProperty(t,"__esModule",{value:!0});var r=n(2);function i(e,t){return e^t}t.addOrSubtractGF=i,t.default=function(){function e(e,t,n){this.primitive=e,this.size=t,this.generatorBase=n,this.expTable=Array(this.size),this.logTable=Array(this.size);for(var i=1,a=0;a<this.size;a++)this.expTable[a]=i,i*=2,i>=this.size&&(i=(i^this.primitive)&this.size-1);for(var a=0;a<this.size-1;a++)this.logTable[this.expTable[a]]=a;this.zero=new r.default(this,Uint8ClampedArray.from([0])),this.one=new r.default(this,Uint8ClampedArray.from([1]))}return e.prototype.multiply=function(e,t){return e===0||t===0?0:this.expTable[(this.logTable[e]+this.logTable[t])%(this.size-1)]},e.prototype.inverse=function(e){if(e===0)throw Error(`Can't invert 0`);return this.expTable[this.size-this.logTable[e]-1]},e.prototype.buildMonomial=function(e,t){if(e<0)throw Error(`Invalid monomial degree less than 0`);if(t===0)return this.zero;var n=new Uint8ClampedArray(e+1);return n[0]=t,new r.default(this,n)},e.prototype.log=function(e){if(e===0)throw Error(`Can't take log(0)`);return this.logTable[e]},e.prototype.exp=function(e){return this.expTable[e]},e}()}),(function(e,t,n){"use strict";Object.defineProperty(t,"__esModule",{value:!0});var r=n(1);t.default=function(){function e(e,t){if(t.length===0)throw Error(`No coefficients.`);this.field=e;var n=t.length;if(n>1&&t[0]===0){for(var r=1;r<n&&t[r]===0;)r++;if(r===n)this.coefficients=e.zero.coefficients;else{this.coefficients=new Uint8ClampedArray(n-r);for(var i=0;i<this.coefficients.length;i++)this.coefficients[i]=t[r+i]}}else this.coefficients=t}return e.prototype.degree=function(){return this.coefficients.length-1},e.prototype.isZero=function(){return this.coefficients[0]===0},e.prototype.getCoefficient=function(e){return this.coefficients[this.coefficients.length-1-e]},e.prototype.addOrSubtract=function(t){var n;if(this.isZero())return t;if(t.isZero())return this;var i=this.coefficients,a=t.coefficients;i.length>a.length&&(n=[a,i],i=n[0],a=n[1]);for(var o=new Uint8ClampedArray(a.length),s=a.length-i.length,c=0;c<s;c++)o[c]=a[c];for(var c=s;c<a.length;c++)o[c]=r.addOrSubtractGF(i[c-s],a[c]);return new e(this.field,o)},e.prototype.multiply=function(t){if(t===0)return this.field.zero;if(t===1)return this;for(var n=this.coefficients.length,r=new Uint8ClampedArray(n),i=0;i<n;i++)r[i]=this.field.multiply(this.coefficients[i],t);return new e(this.field,r)},e.prototype.multiplyPoly=function(t){if(this.isZero()||t.isZero())return this.field.zero;for(var n=this.coefficients,i=n.length,a=t.coefficients,o=a.length,s=new Uint8ClampedArray(i+o-1),c=0;c<i;c++)for(var l=n[c],u=0;u<o;u++)s[c+u]=r.addOrSubtractGF(s[c+u],this.field.multiply(l,a[u]));return new e(this.field,s)},e.prototype.multiplyByMonomial=function(t,n){if(t<0)throw Error(`Invalid degree less than 0`);if(n===0)return this.field.zero;for(var r=this.coefficients.length,i=new Uint8ClampedArray(r+t),a=0;a<r;a++)i[a]=this.field.multiply(this.coefficients[a],n);return new e(this.field,i)},e.prototype.evaluateAt=function(e){var t=0;if(e===0)return this.getCoefficient(0);var n=this.coefficients.length;if(e===1)return this.coefficients.forEach(function(e){t=r.addOrSubtractGF(t,e)}),t;t=this.coefficients[0];for(var i=1;i<n;i++)t=r.addOrSubtractGF(this.field.multiply(e,t),this.coefficients[i]);return t},e}()}),(function(e,t,n){"use strict";Object.defineProperty(t,"__esModule",{value:!0});var r=n(4),i=n(5),a=n(11),o=n(12);function s(e){var t=o.locate(e);if(!t)return null;for(var n=0,r=t;n<r.length;n++){var s=r[n],c=a.extract(e,s),l=i.decode(c.matrix);if(l)return{binaryData:l.bytes,data:l.text,chunks:l.chunks,version:l.version,location:{topRightCorner:c.mappingFunction(s.dimension,0),topLeftCorner:c.mappingFunction(0,0),bottomRightCorner:c.mappingFunction(s.dimension,s.dimension),bottomLeftCorner:c.mappingFunction(0,s.dimension),topRightFinderPattern:s.topRight,topLeftFinderPattern:s.topLeft,bottomLeftFinderPattern:s.bottomLeft,bottomRightAlignmentPattern:s.alignmentPattern}}}return null}var c={inversionAttempts:`attemptBoth`};function l(e,t,n,i){i===void 0&&(i={});var a=c;Object.keys(a||{}).forEach(function(e){a[e]=i[e]||a[e]});var o=a.inversionAttempts===`attemptBoth`||a.inversionAttempts===`invertFirst`,l=a.inversionAttempts===`onlyInvert`||a.inversionAttempts===`invertFirst`,u=r.binarize(e,t,n,o),d=u.binarized,f=u.inverted,p=s(l?f:d);return p||a.inversionAttempts!==`attemptBoth`&&a.inversionAttempts!==`invertFirst`||(p=s(l?d:f)),p}l.default=l,t.default=l}),(function(e,t,n){"use strict";Object.defineProperty(t,"__esModule",{value:!0});var r=n(0),i=8,a=24;function o(e,t,n){return e<t?t:e>n?n:e}var s=function(){function e(e,t){this.width=e,this.data=new Uint8ClampedArray(e*t)}return e.prototype.get=function(e,t){return this.data[t*this.width+e]},e.prototype.set=function(e,t,n){this.data[t*this.width+e]=n},e}();function c(e,t,n,c){if(e.length!==t*n*4)throw Error(`Malformed data passed to binarizer.`);for(var l=new s(t,n),u=0;u<t;u++)for(var d=0;d<n;d++){var f=e[(d*t+u)*4+0],p=e[(d*t+u)*4+1],m=e[(d*t+u)*4+2];l.set(u,d,.2126*f+.7152*p+.0722*m)}for(var h=Math.ceil(t/i),g=Math.ceil(n/i),_=new s(h,g),v=0;v<g;v++)for(var y=0;y<h;y++){for(var b=0,x=1/0,S=0,d=0;d<i;d++)for(var u=0;u<i;u++){var C=l.get(y*i+u,v*i+d);b+=C,x=Math.min(x,C),S=Math.max(S,C)}var w=b/Math.pow(i,2);if(S-x<=a&&(w=x/2,v>0&&y>0)){var T=(_.get(y,v-1)+2*_.get(y-1,v)+_.get(y-1,v-1))/4;x<T&&(w=T)}_.set(y,v,w)}var E=r.BitMatrix.createEmpty(t,n),D=null;c&&(D=r.BitMatrix.createEmpty(t,n));for(var v=0;v<g;v++)for(var y=0;y<h;y++){for(var O=o(y,2,h-3),k=o(v,2,g-3),b=0,A=-2;A<=2;A++)for(var j=-2;j<=2;j++)b+=_.get(O+A,k+j);for(var M=b/25,A=0;A<i;A++)for(var j=0;j<i;j++){var u=y*i+A,d=v*i+j,N=l.get(u,d);E.set(u,d,N<=M),c&&D.set(u,d,!(N<=M))}}return c?{binarized:E,inverted:D}:{binarized:E}}t.binarize=c}),(function(e,t,n){"use strict";Object.defineProperty(t,"__esModule",{value:!0});var r=n(0),i=n(6),a=n(9),o=n(10);function s(e,t){for(var n=e^t,r=0;n;)r++,n&=n-1;return r}function c(e,t){return t<<1|e}var l=[{bits:21522,formatInfo:{errorCorrectionLevel:1,dataMask:0}},{bits:20773,formatInfo:{errorCorrectionLevel:1,dataMask:1}},{bits:24188,formatInfo:{errorCorrectionLevel:1,dataMask:2}},{bits:23371,formatInfo:{errorCorrectionLevel:1,dataMask:3}},{bits:17913,formatInfo:{errorCorrectionLevel:1,dataMask:4}},{bits:16590,formatInfo:{errorCorrectionLevel:1,dataMask:5}},{bits:20375,formatInfo:{errorCorrectionLevel:1,dataMask:6}},{bits:19104,formatInfo:{errorCorrectionLevel:1,dataMask:7}},{bits:30660,formatInfo:{errorCorrectionLevel:0,dataMask:0}},{bits:29427,formatInfo:{errorCorrectionLevel:0,dataMask:1}},{bits:32170,formatInfo:{errorCorrectionLevel:0,dataMask:2}},{bits:30877,formatInfo:{errorCorrectionLevel:0,dataMask:3}},{bits:26159,formatInfo:{errorCorrectionLevel:0,dataMask:4}},{bits:25368,formatInfo:{errorCorrectionLevel:0,dataMask:5}},{bits:27713,formatInfo:{errorCorrectionLevel:0,dataMask:6}},{bits:26998,formatInfo:{errorCorrectionLevel:0,dataMask:7}},{bits:5769,formatInfo:{errorCorrectionLevel:3,dataMask:0}},{bits:5054,formatInfo:{errorCorrectionLevel:3,dataMask:1}},{bits:7399,formatInfo:{errorCorrectionLevel:3,dataMask:2}},{bits:6608,formatInfo:{errorCorrectionLevel:3,dataMask:3}},{bits:1890,formatInfo:{errorCorrectionLevel:3,dataMask:4}},{bits:597,formatInfo:{errorCorrectionLevel:3,dataMask:5}},{bits:3340,formatInfo:{errorCorrectionLevel:3,dataMask:6}},{bits:2107,formatInfo:{errorCorrectionLevel:3,dataMask:7}},{bits:13663,formatInfo:{errorCorrectionLevel:2,dataMask:0}},{bits:12392,formatInfo:{errorCorrectionLevel:2,dataMask:1}},{bits:16177,formatInfo:{errorCorrectionLevel:2,dataMask:2}},{bits:14854,formatInfo:{errorCorrectionLevel:2,dataMask:3}},{bits:9396,formatInfo:{errorCorrectionLevel:2,dataMask:4}},{bits:8579,formatInfo:{errorCorrectionLevel:2,dataMask:5}},{bits:11994,formatInfo:{errorCorrectionLevel:2,dataMask:6}},{bits:11245,formatInfo:{errorCorrectionLevel:2,dataMask:7}}],u=[function(e){return(e.y+e.x)%2==0},function(e){return e.y%2==0},function(e){return e.x%3==0},function(e){return(e.y+e.x)%3==0},function(e){return(Math.floor(e.y/2)+Math.floor(e.x/3))%2==0},function(e){return e.x*e.y%2+e.x*e.y%3==0},function(e){return(e.y*e.x%2+e.y*e.x%3)%2==0},function(e){return((e.y+e.x)%2+e.y*e.x%3)%2==0}];function d(e){var t=17+4*e.versionNumber,n=r.BitMatrix.createEmpty(t,t);n.setRegion(0,0,9,9,!0),n.setRegion(t-8,0,8,9,!0),n.setRegion(0,t-8,9,8,!0);for(var i=0,a=e.alignmentPatternCenters;i<a.length;i++)for(var o=a[i],s=0,c=e.alignmentPatternCenters;s<c.length;s++){var l=c[s];o===6&&l===6||o===6&&l===t-7||o===t-7&&l===6||n.setRegion(o-2,l-2,5,5,!0)}return n.setRegion(6,9,1,t-17,!0),n.setRegion(9,6,t-17,1,!0),e.versionNumber>6&&(n.setRegion(t-11,0,3,6,!0),n.setRegion(0,t-11,6,3,!0)),n}function f(e,t,n){for(var r=u[n.dataMask],i=e.height,a=d(t),o=[],s=0,l=0,f=!0,p=i-1;p>0;p-=2){p===6&&p--;for(var m=0;m<i;m++)for(var h=f?i-1-m:m,g=0;g<2;g++){var _=p-g;if(!a.get(_,h)){l++;var v=e.get(_,h);r({y:h,x:_})&&(v=!v),s=c(v,s),l===8&&(o.push(s),l=0,s=0)}}f=!f}return o}function p(e){var t=e.height,n=Math.floor((t-17)/4);if(n<=6)return o.VERSIONS[n-1];for(var r=0,i=5;i>=0;i--)for(var a=t-9;a>=t-11;a--)r=c(e.get(a,i),r);for(var l=0,a=5;a>=0;a--)for(var i=t-9;i>=t-11;i--)l=c(e.get(a,i),l);for(var u=1/0,d,f=0,p=o.VERSIONS;f<p.length;f++){var m=p[f];if(m.infoBits===r||m.infoBits===l)return m;var h=s(r,m.infoBits);h<u&&(d=m,u=h),h=s(l,m.infoBits),h<u&&(d=m,u=h)}if(u<=3)return d}function m(e){for(var t=0,n=0;n<=8;n++)n!==6&&(t=c(e.get(n,8),t));for(var r=7;r>=0;r--)r!==6&&(t=c(e.get(8,r),t));for(var i=e.height,a=0,r=i-1;r>=i-7;r--)a=c(e.get(8,r),a);for(var n=i-8;n<i;n++)a=c(e.get(n,8),a);for(var o=1/0,u=null,d=0,f=l;d<f.length;d++){var p=f[d],m=p.bits,h=p.formatInfo;if(m===t||m===a)return h;var g=s(t,m);g<o&&(u=h,o=g),t!==a&&(g=s(a,m),g<o&&(u=h,o=g))}return o<=3?u:null}function h(e,t,n){var r=t.errorCorrectionLevels[n],i=[],a=0;if(r.ecBlocks.forEach(function(e){for(var t=0;t<e.numBlocks;t++)i.push({numDataCodewords:e.dataCodewordsPerBlock,codewords:[]}),a+=e.dataCodewordsPerBlock+r.ecCodewordsPerBlock}),e.length<a)return null;e=e.slice(0,a);for(var o=r.ecBlocks[0].dataCodewordsPerBlock,s=0;s<o;s++)for(var c=0,l=i;c<l.length;c++){var u=l[c];u.codewords.push(e.shift())}if(r.ecBlocks.length>1)for(var d=r.ecBlocks[0].numBlocks,f=r.ecBlocks[1].numBlocks,s=0;s<f;s++)i[d+s].codewords.push(e.shift());for(;e.length>0;)for(var p=0,m=i;p<m.length;p++){var u=m[p];u.codewords.push(e.shift())}return i}function g(e){var t=p(e);if(!t)return null;var n=m(e);if(!n)return null;var r=h(f(e,t,n),t,n.errorCorrectionLevel);if(!r)return null;for(var o=r.reduce(function(e,t){return e+t.numDataCodewords},0),s=new Uint8ClampedArray(o),c=0,l=0,u=r;l<u.length;l++){var d=u[l],g=a.decode(d.codewords,d.codewords.length-d.numDataCodewords);if(!g)return null;for(var _=0;_<d.numDataCodewords;_++)s[c++]=g[_]}try{return i.decode(s,t.versionNumber)}catch(e){return null}}function _(e){if(e==null)return null;var t=g(e);if(t)return t;for(var n=0;n<e.width;n++)for(var r=n+1;r<e.height;r++)e.get(n,r)!==e.get(r,n)&&(e.set(n,r,!e.get(n,r)),e.set(r,n,!e.get(r,n)));return g(e)}t.decode=_}),(function(e,t,n){"use strict";Object.defineProperty(t,"__esModule",{value:!0});var r=n(7),i=n(8),a;(function(e){e.Numeric=`numeric`,e.Alphanumeric=`alphanumeric`,e.Byte=`byte`,e.Kanji=`kanji`,e.ECI=`eci`})(a=t.Mode||(t.Mode={}));var o;(function(e){e[e.Terminator=0]=`Terminator`,e[e.Numeric=1]=`Numeric`,e[e.Alphanumeric=2]=`Alphanumeric`,e[e.Byte=4]=`Byte`,e[e.Kanji=8]=`Kanji`,e[e.ECI=7]=`ECI`})(o||(o={}));function s(e,t){for(var n=[],r=``,i=[10,12,14][t],a=e.readBits(i);a>=3;){var o=e.readBits(10);if(o>=1e3)throw Error(`Invalid numeric value above 999`);var s=Math.floor(o/100),c=Math.floor(o/10)%10,l=o%10;n.push(48+s,48+c,48+l),r+=s.toString()+c.toString()+l.toString(),a-=3}if(a===2){var o=e.readBits(7);if(o>=100)throw Error(`Invalid numeric value above 99`);var s=Math.floor(o/10),c=o%10;n.push(48+s,48+c),r+=s.toString()+c.toString()}else if(a===1){var o=e.readBits(4);if(o>=10)throw Error(`Invalid numeric value above 9`);n.push(48+o),r+=o.toString()}return{bytes:n,text:r}}var c=`0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:`.split(``);function l(e,t){for(var n=[],r=``,i=[9,11,13][t],a=e.readBits(i);a>=2;){var o=e.readBits(11),s=Math.floor(o/45),l=o%45;n.push(c[s].charCodeAt(0),c[l].charCodeAt(0)),r+=c[s]+c[l],a-=2}if(a===1){var s=e.readBits(6);n.push(c[s].charCodeAt(0)),r+=c[s]}return{bytes:n,text:r}}function u(e,t){for(var n=[],r=``,i=[8,16,16][t],a=e.readBits(i),o=0;o<a;o++){var s=e.readBits(8);n.push(s)}try{r+=decodeURIComponent(n.map(function(e){return`%`+(`0`+e.toString(16)).substr(-2)}).join(``))}catch(e){}return{bytes:n,text:r}}function d(e,t){for(var n=[],r=``,a=[8,10,12][t],o=e.readBits(a),s=0;s<o;s++){var c=e.readBits(13),l=Math.floor(c/192)<<8|c%192;l+=l<7936?33088:49472,n.push(l>>8,l&255),r+=String.fromCharCode(i.shiftJISTable[l])}return{bytes:n,text:r}}function f(e,t){for(var n,i,c,f,p=new r.BitStream(e),m=t<=9?0:t<=26?1:2,h={text:``,bytes:[],chunks:[],version:t};p.available()>=4;){var g=p.readBits(4);if(g===o.Terminator)return h;if(g===o.ECI)p.readBits(1)===0?h.chunks.push({type:a.ECI,assignmentNumber:p.readBits(7)}):p.readBits(1)===0?h.chunks.push({type:a.ECI,assignmentNumber:p.readBits(14)}):p.readBits(1)===0?h.chunks.push({type:a.ECI,assignmentNumber:p.readBits(21)}):h.chunks.push({type:a.ECI,assignmentNumber:-1});else if(g===o.Numeric){var _=s(p,m);h.text+=_.text,(n=h.bytes).push.apply(n,_.bytes),h.chunks.push({type:a.Numeric,text:_.text})}else if(g===o.Alphanumeric){var v=l(p,m);h.text+=v.text,(i=h.bytes).push.apply(i,v.bytes),h.chunks.push({type:a.Alphanumeric,text:v.text})}else if(g===o.Byte){var y=u(p,m);h.text+=y.text,(c=h.bytes).push.apply(c,y.bytes),h.chunks.push({type:a.Byte,bytes:y.bytes,text:y.text})}else if(g===o.Kanji){var b=d(p,m);h.text+=b.text,(f=h.bytes).push.apply(f,b.bytes),h.chunks.push({type:a.Kanji,bytes:b.bytes,text:b.text})}}if(p.available()===0||p.readBits(p.available())===0)return h}t.decode=f}),(function(e,t,n){"use strict";Object.defineProperty(t,"__esModule",{value:!0}),t.BitStream=function(){function e(e){this.byteOffset=0,this.bitOffset=0,this.bytes=e}return e.prototype.readBits=function(e){if(e<1||e>32||e>this.available())throw Error(`Cannot read `+e.toString()+` bits`);var t=0;if(this.bitOffset>0){var n=8-this.bitOffset,r=e<n?e:n,i=n-r,a=255>>8-r<<i;t=(this.bytes[this.byteOffset]&a)>>i,e-=r,this.bitOffset+=r,this.bitOffset===8&&(this.bitOffset=0,this.byteOffset++)}if(e>0){for(;e>=8;)t=t<<8|this.bytes[this.byteOffset]&255,this.byteOffset++,e-=8;if(e>0){var i=8-e,a=255>>i<<i;t=t<<e|(this.bytes[this.byteOffset]&a)>>i,this.bitOffset+=e}}return t},e.prototype.available=function(){return 8*(this.bytes.length-this.byteOffset)-this.bitOffset},e}()}),(function(e,t,n){"use strict";Object.defineProperty(t,"__esModule",{value:!0}),t.shiftJISTable={32:32,33:33,34:34,35:35,36:36,37:37,38:38,39:39,40:40,41:41,42:42,43:43,44:44,45:45,46:46,47:47,48:48,49:49,50:50,51:51,52:52,53:53,54:54,55:55,56:56,57:57,58:58,59:59,60:60,61:61,62:62,63:63,64:64,65:65,66:66,67:67,68:68,69:69,70:70,71:71,72:72,73:73,74:74,75:75,76:76,77:77,78:78,79:79,80:80,81:81,82:82,83:83,84:84,85:85,86:86,87:87,88:88,89:89,90:90,91:91,92:165,93:93,94:94,95:95,96:96,97:97,98:98,99:99,100:100,101:101,102:102,103:103,104:104,105:105,106:106,107:107,108:108,109:109,110:110,111:111,112:112,113:113,114:114,115:115,116:116,117:117,118:118,119:119,120:120,121:121,122:122,123:123,124:124,125:125,126:8254,33088:12288,33089:12289,33090:12290,33091:65292,33092:65294,33093:12539,33094:65306,33095:65307,33096:65311,33097:65281,33098:12443,33099:12444,33100:180,33101:65344,33102:168,33103:65342,33104:65507,33105:65343,33106:12541,33107:12542,33108:12445,33109:12446,33110:12291,33111:20189,33112:12293,33113:12294,33114:12295,33115:12540,33116:8213,33117:8208,33118:65295,33119:92,33120:12316,33121:8214,33122:65372,33123:8230,33124:8229,33125:8216,33126:8217,33127:8220,33128:8221,33129:65288,33130:65289,33131:12308,33132:12309,33133:65339,33134:65341,33135:65371,33136:65373,33137:12296,33138:12297,33139:12298,33140:12299,33141:12300,33142:12301,33143:12302,33144:12303,33145:12304,33146:12305,33147:65291,33148:8722,33149:177,33150:215,33152:247,33153:65309,33154:8800,33155:65308,33156:65310,33157:8806,33158:8807,33159:8734,33160:8756,33161:9794,33162:9792,33163:176,33164:8242,33165:8243,33166:8451,33167:65509,33168:65284,33169:162,33170:163,33171:65285,33172:65283,33173:65286,33174:65290,33175:65312,33176:167,33177:9734,33178:9733,33179:9675,33180:9679,33181:9678,33182:9671,33183:9670,33184:9633,33185:9632,33186:9651,33187:9650,33188:9661,33189:9660,33190:8251,33191:12306,33192:8594,33193:8592,33194:8593,33195:8595,33196:12307,33208:8712,33209:8715,33210:8838,33211:8839,33212:8834,33213:8835,33214:8746,33215:8745,33224:8743,33225:8744,33226:172,33227:8658,33228:8660,33229:8704,33230:8707,33242:8736,33243:8869,33244:8978,33245:8706,33246:8711,33247:8801,33248:8786,33249:8810,33250:8811,33251:8730,33252:8765,33253:8733,33254:8757,33255:8747,33256:8748,33264:8491,33265:8240,33266:9839,33267:9837,33268:9834,33269:8224,33270:8225,33271:182,33276:9711,33359:65296,33360:65297,33361:65298,33362:65299,33363:65300,33364:65301,33365:65302,33366:65303,33367:65304,33368:65305,33376:65313,33377:65314,33378:65315,33379:65316,33380:65317,33381:65318,33382:65319,33383:65320,33384:65321,33385:65322,33386:65323,33387:65324,33388:65325,33389:65326,33390:65327,33391:65328,33392:65329,33393:65330,33394:65331,33395:65332,33396:65333,33397:65334,33398:65335,33399:65336,33400:65337,33401:65338,33409:65345,33410:65346,33411:65347,33412:65348,33413:65349,33414:65350,33415:65351,33416:65352,33417:65353,33418:65354,33419:65355,33420:65356,33421:65357,33422:65358,33423:65359,33424:65360,33425:65361,33426:65362,33427:65363,33428:65364,33429:65365,33430:65366,33431:65367,33432:65368,33433:65369,33434:65370,33439:12353,33440:12354,33441:12355,33442:12356,33443:12357,33444:12358,33445:12359,33446:12360,33447:12361,33448:12362,33449:12363,33450:12364,33451:12365,33452:12366,33453:12367,33454:12368,33455:12369,33456:12370,33457:12371,33458:12372,33459:12373,33460:12374,33461:12375,33462:12376,33463:12377,33464:12378,33465:12379,33466:12380,33467:12381,33468:12382,33469:12383,33470:12384,33471:12385,33472:12386,33473:12387,33474:12388,33475:12389,33476:12390,33477:12391,33478:12392,33479:12393,33480:12394,33481:12395,33482:12396,33483:12397,33484:12398,33485:12399,33486:12400,33487:12401,33488:12402,33489:12403,33490:12404,33491:12405,33492:12406,33493:12407,33494:12408,33495:12409,33496:12410,33497:12411,33498:12412,33499:12413,33500:12414,33501:12415,33502:12416,33503:12417,33504:12418,33505:12419,33506:12420,33507:12421,33508:12422,33509:12423,33510:12424,33511:12425,33512:12426,33513:12427,33514:12428,33515:12429,33516:12430,33517:12431,33518:12432,33519:12433,33520:12434,33521:12435,33600:12449,33601:12450,33602:12451,33603:12452,33604:12453,33605:12454,33606:12455,33607:12456,33608:12457,33609:12458,33610:12459,33611:12460,33612:12461,33613:12462,33614:12463,33615:12464,33616:12465,33617:12466,33618:12467,33619:12468,33620:12469,33621:12470,33622:12471,33623:12472,33624:12473,33625:12474,33626:12475,33627:12476,33628:12477,33629:12478,33630:12479,33631:12480,33632:12481,33633:12482,33634:12483,33635:12484,33636:12485,33637:12486,33638:12487,33639:12488,33640:12489,33641:12490,33642:12491,33643:12492,33644:12493,33645:12494,33646:12495,33647:12496,33648:12497,33649:12498,33650:12499,33651:12500,33652:12501,33653:12502,33654:12503,33655:12504,33656:12505,33657:12506,33658:12507,33659:12508,33660:12509,33661:12510,33662:12511,33664:12512,33665:12513,33666:12514,33667:12515,33668:12516,33669:12517,33670:12518,33671:12519,33672:12520,33673:12521,33674:12522,33675:12523,33676:12524,33677:12525,33678:12526,33679:12527,33680:12528,33681:12529,33682:12530,33683:12531,33684:12532,33685:12533,33686:12534,33695:913,33696:914,33697:915,33698:916,33699:917,33700:918,33701:919,33702:920,33703:921,33704:922,33705:923,33706:924,33707:925,33708:926,33709:927,33710:928,33711:929,33712:931,33713:932,33714:933,33715:934,33716:935,33717:936,33718:937,33727:945,33728:946,33729:947,33730:948,33731:949,33732:950,33733:951,33734:952,33735:953,33736:954,33737:955,33738:956,33739:957,33740:958,33741:959,33742:960,33743:961,33744:963,33745:964,33746:965,33747:966,33748:967,33749:968,33750:969,33856:1040,33857:1041,33858:1042,33859:1043,33860:1044,33861:1045,33862:1025,33863:1046,33864:1047,33865:1048,33866:1049,33867:1050,33868:1051,33869:1052,33870:1053,33871:1054,33872:1055,33873:1056,33874:1057,33875:1058,33876:1059,33877:1060,33878:1061,33879:1062,33880:1063,33881:1064,33882:1065,33883:1066,33884:1067,33885:1068,33886:1069,33887:1070,33888:1071,33904:1072,33905:1073,33906:1074,33907:1075,33908:1076,33909:1077,33910:1105,33911:1078,33912:1079,33913:1080,33914:1081,33915:1082,33916:1083,33917:1084,33918:1085,33920:1086,33921:1087,33922:1088,33923:1089,33924:1090,33925:1091,33926:1092,33927:1093,33928:1094,33929:1095,33930:1096,33931:1097,33932:1098,33933:1099,33934:1100,33935:1101,33936:1102,33937:1103,33951:9472,33952:9474,33953:9484,33954:9488,33955:9496,33956:9492,33957:9500,33958:9516,33959:9508,33960:9524,33961:9532,33962:9473,33963:9475,33964:9487,33965:9491,33966:9499,33967:9495,33968:9507,33969:9523,33970:9515,33971:9531,33972:9547,33973:9504,33974:9519,33975:9512,33976:9527,33977:9535,33978:9501,33979:9520,33980:9509,33981:9528,33982:9538,34975:20124,34976:21782,34977:23043,34978:38463,34979:21696,34980:24859,34981:25384,34982:23030,34983:36898,34984:33909,34985:33564,34986:31312,34987:24746,34988:25569,34989:28197,34990:26093,34991:33894,34992:33446,34993:39925,34994:26771,34995:22311,34996:26017,34997:25201,34998:23451,34999:22992,35e3:34427,35001:39156,35002:32098,35003:32190,35004:39822,35005:25110,35006:31903,35007:34999,35008:23433,35009:24245,35010:25353,35011:26263,35012:26696,35013:38343,35014:38797,35015:26447,35016:20197,35017:20234,35018:20301,35019:20381,35020:20553,35021:22258,35022:22839,35023:22996,35024:23041,35025:23561,35026:24799,35027:24847,35028:24944,35029:26131,35030:26885,35031:28858,35032:30031,35033:30064,35034:31227,35035:32173,35036:32239,35037:32963,35038:33806,35039:34915,35040:35586,35041:36949,35042:36986,35043:21307,35044:20117,35045:20133,35046:22495,35047:32946,35048:37057,35049:30959,35050:19968,35051:22769,35052:28322,35053:36920,35054:31282,35055:33576,35056:33419,35057:39983,35058:20801,35059:21360,35060:21693,35061:21729,35062:22240,35063:23035,35064:24341,35065:39154,35066:28139,35067:32996,35068:34093,35136:38498,35137:38512,35138:38560,35139:38907,35140:21515,35141:21491,35142:23431,35143:28879,35144:32701,35145:36802,35146:38632,35147:21359,35148:40284,35149:31418,35150:19985,35151:30867,35152:33276,35153:28198,35154:22040,35155:21764,35156:27421,35157:34074,35158:39995,35159:23013,35160:21417,35161:28006,35162:29916,35163:38287,35164:22082,35165:20113,35166:36939,35167:38642,35168:33615,35169:39180,35170:21473,35171:21942,35172:23344,35173:24433,35174:26144,35175:26355,35176:26628,35177:27704,35178:27891,35179:27945,35180:29787,35181:30408,35182:31310,35183:38964,35184:33521,35185:34907,35186:35424,35187:37613,35188:28082,35189:30123,35190:30410,35191:39365,35192:24742,35193:35585,35194:36234,35195:38322,35196:27022,35197:21421,35198:20870,35200:22290,35201:22576,35202:22852,35203:23476,35204:24310,35205:24616,35206:25513,35207:25588,35208:27839,35209:28436,35210:28814,35211:28948,35212:29017,35213:29141,35214:29503,35215:32257,35216:33398,35217:33489,35218:34199,35219:36960,35220:37467,35221:40219,35222:22633,35223:26044,35224:27738,35225:29989,35226:20985,35227:22830,35228:22885,35229:24448,35230:24540,35231:25276,35232:26106,35233:27178,35234:27431,35235:27572,35236:29579,35237:32705,35238:35158,35239:40236,35240:40206,35241:40644,35242:23713,35243:27798,35244:33659,35245:20740,35246:23627,35247:25014,35248:33222,35249:26742,35250:29281,35251:20057,35252:20474,35253:21368,35254:24681,35255:28201,35256:31311,35257:38899,35258:19979,35259:21270,35260:20206,35261:20309,35262:20285,35263:20385,35264:20339,35265:21152,35266:21487,35267:22025,35268:22799,35269:23233,35270:23478,35271:23521,35272:31185,35273:26247,35274:26524,35275:26550,35276:27468,35277:27827,35278:28779,35279:29634,35280:31117,35281:31166,35282:31292,35283:31623,35284:33457,35285:33499,35286:33540,35287:33655,35288:33775,35289:33747,35290:34662,35291:35506,35292:22057,35293:36008,35294:36838,35295:36942,35296:38686,35297:34442,35298:20420,35299:23784,35300:25105,35301:29273,35302:30011,35303:33253,35304:33469,35305:34558,35306:36032,35307:38597,35308:39187,35309:39381,35310:20171,35311:20250,35312:35299,35313:22238,35314:22602,35315:22730,35316:24315,35317:24555,35318:24618,35319:24724,35320:24674,35321:25040,35322:25106,35323:25296,35324:25913,35392:39745,35393:26214,35394:26800,35395:28023,35396:28784,35397:30028,35398:30342,35399:32117,35400:33445,35401:34809,35402:38283,35403:38542,35404:35997,35405:20977,35406:21182,35407:22806,35408:21683,35409:23475,35410:23830,35411:24936,35412:27010,35413:28079,35414:30861,35415:33995,35416:34903,35417:35442,35418:37799,35419:39608,35420:28012,35421:39336,35422:34521,35423:22435,35424:26623,35425:34510,35426:37390,35427:21123,35428:22151,35429:21508,35430:24275,35431:25313,35432:25785,35433:26684,35434:26680,35435:27579,35436:29554,35437:30906,35438:31339,35439:35226,35440:35282,35441:36203,35442:36611,35443:37101,35444:38307,35445:38548,35446:38761,35447:23398,35448:23731,35449:27005,35450:38989,35451:38990,35452:25499,35453:31520,35454:27179,35456:27263,35457:26806,35458:39949,35459:28511,35460:21106,35461:21917,35462:24688,35463:25324,35464:27963,35465:28167,35466:28369,35467:33883,35468:35088,35469:36676,35470:19988,35471:39993,35472:21494,35473:26907,35474:27194,35475:38788,35476:26666,35477:20828,35478:31427,35479:33970,35480:37340,35481:37772,35482:22107,35483:40232,35484:26658,35485:33541,35486:33841,35487:31909,35488:21e3,35489:33477,35490:29926,35491:20094,35492:20355,35493:20896,35494:23506,35495:21002,35496:21208,35497:21223,35498:24059,35499:21914,35500:22570,35501:23014,35502:23436,35503:23448,35504:23515,35505:24178,35506:24185,35507:24739,35508:24863,35509:24931,35510:25022,35511:25563,35512:25954,35513:26577,35514:26707,35515:26874,35516:27454,35517:27475,35518:27735,35519:28450,35520:28567,35521:28485,35522:29872,35523:29976,35524:30435,35525:30475,35526:31487,35527:31649,35528:31777,35529:32233,35530:32566,35531:32752,35532:32925,35533:33382,35534:33694,35535:35251,35536:35532,35537:36011,35538:36996,35539:37969,35540:38291,35541:38289,35542:38306,35543:38501,35544:38867,35545:39208,35546:33304,35547:20024,35548:21547,35549:23736,35550:24012,35551:29609,35552:30284,35553:30524,35554:23721,35555:32747,35556:36107,35557:38593,35558:38929,35559:38996,35560:39e3,35561:20225,35562:20238,35563:21361,35564:21916,35565:22120,35566:22522,35567:22855,35568:23305,35569:23492,35570:23696,35571:24076,35572:24190,35573:24524,35574:25582,35575:26426,35576:26071,35577:26082,35578:26399,35579:26827,35580:26820,35648:27231,35649:24112,35650:27589,35651:27671,35652:27773,35653:30079,35654:31048,35655:23395,35656:31232,35657:32e3,35658:24509,35659:35215,35660:35352,35661:36020,35662:36215,35663:36556,35664:36637,35665:39138,35666:39438,35667:39740,35668:20096,35669:20605,35670:20736,35671:22931,35672:23452,35673:25135,35674:25216,35675:25836,35676:27450,35677:29344,35678:30097,35679:31047,35680:32681,35681:34811,35682:35516,35683:35696,35684:25516,35685:33738,35686:38816,35687:21513,35688:21507,35689:21931,35690:26708,35691:27224,35692:35440,35693:30759,35694:26485,35695:40653,35696:21364,35697:23458,35698:33050,35699:34384,35700:36870,35701:19992,35702:20037,35703:20167,35704:20241,35705:21450,35706:21560,35707:23470,35708:24339,35709:24613,35710:25937,35712:26429,35713:27714,35714:27762,35715:27875,35716:28792,35717:29699,35718:31350,35719:31406,35720:31496,35721:32026,35722:31998,35723:32102,35724:26087,35725:29275,35726:21435,35727:23621,35728:24040,35729:25298,35730:25312,35731:25369,35732:28192,35733:34394,35734:35377,35735:36317,35736:37624,35737:28417,35738:31142,35739:39770,35740:20136,35741:20139,35742:20140,35743:20379,35744:20384,35745:20689,35746:20807,35747:31478,35748:20849,35749:20982,35750:21332,35751:21281,35752:21375,35753:21483,35754:21932,35755:22659,35756:23777,35757:24375,35758:24394,35759:24623,35760:24656,35761:24685,35762:25375,35763:25945,35764:27211,35765:27841,35766:29378,35767:29421,35768:30703,35769:33016,35770:33029,35771:33288,35772:34126,35773:37111,35774:37857,35775:38911,35776:39255,35777:39514,35778:20208,35779:20957,35780:23597,35781:26241,35782:26989,35783:23616,35784:26354,35785:26997,35786:29577,35787:26704,35788:31873,35789:20677,35790:21220,35791:22343,35792:24062,35793:37670,35794:26020,35795:27427,35796:27453,35797:29748,35798:31105,35799:31165,35800:31563,35801:32202,35802:33465,35803:33740,35804:34943,35805:35167,35806:35641,35807:36817,35808:37329,35809:21535,35810:37504,35811:20061,35812:20534,35813:21477,35814:21306,35815:29399,35816:29590,35817:30697,35818:33510,35819:36527,35820:39366,35821:39368,35822:39378,35823:20855,35824:24858,35825:34398,35826:21936,35827:31354,35828:20598,35829:23507,35830:36935,35831:38533,35832:20018,35833:27355,35834:37351,35835:23633,35836:23624,35904:25496,35905:31391,35906:27795,35907:38772,35908:36705,35909:31402,35910:29066,35911:38536,35912:31874,35913:26647,35914:32368,35915:26705,35916:37740,35917:21234,35918:21531,35919:34219,35920:35347,35921:32676,35922:36557,35923:37089,35924:21350,35925:34952,35926:31041,35927:20418,35928:20670,35929:21009,35930:20804,35931:21843,35932:22317,35933:29674,35934:22411,35935:22865,35936:24418,35937:24452,35938:24693,35939:24950,35940:24935,35941:25001,35942:25522,35943:25658,35944:25964,35945:26223,35946:26690,35947:28179,35948:30054,35949:31293,35950:31995,35951:32076,35952:32153,35953:32331,35954:32619,35955:33550,35956:33610,35957:34509,35958:35336,35959:35427,35960:35686,35961:36605,35962:38938,35963:40335,35964:33464,35965:36814,35966:39912,35968:21127,35969:25119,35970:25731,35971:28608,35972:38553,35973:26689,35974:20625,35975:27424,35976:27770,35977:28500,35978:31348,35979:32080,35980:34880,35981:35363,35982:26376,35983:20214,35984:20537,35985:20518,35986:20581,35987:20860,35988:21048,35989:21091,35990:21927,35991:22287,35992:22533,35993:23244,35994:24314,35995:25010,35996:25080,35997:25331,35998:25458,35999:26908,36e3:27177,36001:29309,36002:29356,36003:29486,36004:30740,36005:30831,36006:32121,36007:30476,36008:32937,36009:35211,36010:35609,36011:36066,36012:36562,36013:36963,36014:37749,36015:38522,36016:38997,36017:39443,36018:40568,36019:20803,36020:21407,36021:21427,36022:24187,36023:24358,36024:28187,36025:28304,36026:29572,36027:29694,36028:32067,36029:33335,36030:35328,36031:35578,36032:38480,36033:20046,36034:20491,36035:21476,36036:21628,36037:22266,36038:22993,36039:23396,36040:24049,36041:24235,36042:24359,36043:25144,36044:25925,36045:26543,36046:28246,36047:29392,36048:31946,36049:34996,36050:32929,36051:32993,36052:33776,36053:34382,36054:35463,36055:36328,36056:37431,36057:38599,36058:39015,36059:40723,36060:20116,36061:20114,36062:20237,36063:21320,36064:21577,36065:21566,36066:23087,36067:24460,36068:24481,36069:24735,36070:26791,36071:27278,36072:29786,36073:30849,36074:35486,36075:35492,36076:35703,36077:37264,36078:20062,36079:39881,36080:20132,36081:20348,36082:20399,36083:20505,36084:20502,36085:20809,36086:20844,36087:21151,36088:21177,36089:21246,36090:21402,36091:21475,36092:21521,36160:21518,36161:21897,36162:22353,36163:22434,36164:22909,36165:23380,36166:23389,36167:23439,36168:24037,36169:24039,36170:24055,36171:24184,36172:24195,36173:24218,36174:24247,36175:24344,36176:24658,36177:24908,36178:25239,36179:25304,36180:25511,36181:25915,36182:26114,36183:26179,36184:26356,36185:26477,36186:26657,36187:26775,36188:27083,36189:27743,36190:27946,36191:28009,36192:28207,36193:28317,36194:30002,36195:30343,36196:30828,36197:31295,36198:31968,36199:32005,36200:32024,36201:32094,36202:32177,36203:32789,36204:32771,36205:32943,36206:32945,36207:33108,36208:33167,36209:33322,36210:33618,36211:34892,36212:34913,36213:35611,36214:36002,36215:36092,36216:37066,36217:37237,36218:37489,36219:30783,36220:37628,36221:38308,36222:38477,36224:38917,36225:39321,36226:39640,36227:40251,36228:21083,36229:21163,36230:21495,36231:21512,36232:22741,36233:25335,36234:28640,36235:35946,36236:36703,36237:40633,36238:20811,36239:21051,36240:21578,36241:22269,36242:31296,36243:37239,36244:40288,36245:40658,36246:29508,36247:28425,36248:33136,36249:29969,36250:24573,36251:24794,36252:39592,36253:29403,36254:36796,36255:27492,36256:38915,36257:20170,36258:22256,36259:22372,36260:22718,36261:23130,36262:24680,36263:25031,36264:26127,36265:26118,36266:26681,36267:26801,36268:28151,36269:30165,36270:32058,36271:33390,36272:39746,36273:20123,36274:20304,36275:21449,36276:21766,36277:23919,36278:24038,36279:24046,36280:26619,36281:27801,36282:29811,36283:30722,36284:35408,36285:37782,36286:35039,36287:22352,36288:24231,36289:25387,36290:20661,36291:20652,36292:20877,36293:26368,36294:21705,36295:22622,36296:22971,36297:23472,36298:24425,36299:25165,36300:25505,36301:26685,36302:27507,36303:28168,36304:28797,36305:37319,36306:29312,36307:30741,36308:30758,36309:31085,36310:25998,36311:32048,36312:33756,36313:35009,36314:36617,36315:38555,36316:21092,36317:22312,36318:26448,36319:32618,36320:36001,36321:20916,36322:22338,36323:38442,36324:22586,36325:27018,36326:32948,36327:21682,36328:23822,36329:22524,36330:30869,36331:40442,36332:20316,36333:21066,36334:21643,36335:25662,36336:26152,36337:26388,36338:26613,36339:31364,36340:31574,36341:32034,36342:37679,36343:26716,36344:39853,36345:31545,36346:21273,36347:20874,36348:21047,36416:23519,36417:25334,36418:25774,36419:25830,36420:26413,36421:27578,36422:34217,36423:38609,36424:30352,36425:39894,36426:25420,36427:37638,36428:39851,36429:30399,36430:26194,36431:19977,36432:20632,36433:21442,36434:23665,36435:24808,36436:25746,36437:25955,36438:26719,36439:29158,36440:29642,36441:29987,36442:31639,36443:32386,36444:34453,36445:35715,36446:36059,36447:37240,36448:39184,36449:26028,36450:26283,36451:27531,36452:20181,36453:20180,36454:20282,36455:20351,36456:21050,36457:21496,36458:21490,36459:21987,36460:22235,36461:22763,36462:22987,36463:22985,36464:23039,36465:23376,36466:23629,36467:24066,36468:24107,36469:24535,36470:24605,36471:25351,36472:25903,36473:23388,36474:26031,36475:26045,36476:26088,36477:26525,36478:27490,36480:27515,36481:27663,36482:29509,36483:31049,36484:31169,36485:31992,36486:32025,36487:32043,36488:32930,36489:33026,36490:33267,36491:35222,36492:35422,36493:35433,36494:35430,36495:35468,36496:35566,36497:36039,36498:36060,36499:38604,36500:39164,36501:27503,36502:20107,36503:20284,36504:20365,36505:20816,36506:23383,36507:23546,36508:24904,36509:25345,36510:26178,36511:27425,36512:28363,36513:27835,36514:29246,36515:29885,36516:30164,36517:30913,36518:31034,36519:32780,36520:32819,36521:33258,36522:33940,36523:36766,36524:27728,36525:40575,36526:24335,36527:35672,36528:40235,36529:31482,36530:36600,36531:23437,36532:38635,36533:19971,36534:21489,36535:22519,36536:22833,36537:23241,36538:23460,36539:24713,36540:28287,36541:28422,36542:30142,36543:36074,36544:23455,36545:34048,36546:31712,36547:20594,36548:26612,36549:33437,36550:23649,36551:34122,36552:32286,36553:33294,36554:20889,36555:23556,36556:25448,36557:36198,36558:26012,36559:29038,36560:31038,36561:32023,36562:32773,36563:35613,36564:36554,36565:36974,36566:34503,36567:37034,36568:20511,36569:21242,36570:23610,36571:26451,36572:28796,36573:29237,36574:37196,36575:37320,36576:37675,36577:33509,36578:23490,36579:24369,36580:24825,36581:20027,36582:21462,36583:23432,36584:25163,36585:26417,36586:27530,36587:29417,36588:29664,36589:31278,36590:33131,36591:36259,36592:37202,36593:39318,36594:20754,36595:21463,36596:21610,36597:23551,36598:25480,36599:27193,36600:32172,36601:38656,36602:22234,36603:21454,36604:21608,36672:23447,36673:23601,36674:24030,36675:20462,36676:24833,36677:25342,36678:27954,36679:31168,36680:31179,36681:32066,36682:32333,36683:32722,36684:33261,36685:33311,36686:33936,36687:34886,36688:35186,36689:35728,36690:36468,36691:36655,36692:36913,36693:37195,36694:37228,36695:38598,36696:37276,36697:20160,36698:20303,36699:20805,36700:21313,36701:24467,36702:25102,36703:26580,36704:27713,36705:28171,36706:29539,36707:32294,36708:37325,36709:37507,36710:21460,36711:22809,36712:23487,36713:28113,36714:31069,36715:32302,36716:31899,36717:22654,36718:29087,36719:20986,36720:34899,36721:36848,36722:20426,36723:23803,36724:26149,36725:30636,36726:31459,36727:33308,36728:39423,36729:20934,36730:24490,36731:26092,36732:26991,36733:27529,36734:28147,36736:28310,36737:28516,36738:30462,36739:32020,36740:24033,36741:36981,36742:37255,36743:38918,36744:20966,36745:21021,36746:25152,36747:26257,36748:26329,36749:28186,36750:24246,36751:32210,36752:32626,36753:26360,36754:34223,36755:34295,36756:35576,36757:21161,36758:21465,36759:22899,36760:24207,36761:24464,36762:24661,36763:37604,36764:38500,36765:20663,36766:20767,36767:21213,36768:21280,36769:21319,36770:21484,36771:21736,36772:21830,36773:21809,36774:22039,36775:22888,36776:22974,36777:23100,36778:23477,36779:23558,36780:23567,36781:23569,36782:23578,36783:24196,36784:24202,36785:24288,36786:24432,36787:25215,36788:25220,36789:25307,36790:25484,36791:25463,36792:26119,36793:26124,36794:26157,36795:26230,36796:26494,36797:26786,36798:27167,36799:27189,36800:27836,36801:28040,36802:28169,36803:28248,36804:28988,36805:28966,36806:29031,36807:30151,36808:30465,36809:30813,36810:30977,36811:31077,36812:31216,36813:31456,36814:31505,36815:31911,36816:32057,36817:32918,36818:33750,36819:33931,36820:34121,36821:34909,36822:35059,36823:35359,36824:35388,36825:35412,36826:35443,36827:35937,36828:36062,36829:37284,36830:37478,36831:37758,36832:37912,36833:38556,36834:38808,36835:19978,36836:19976,36837:19998,36838:20055,36839:20887,36840:21104,36841:22478,36842:22580,36843:22732,36844:23330,36845:24120,36846:24773,36847:25854,36848:26465,36849:26454,36850:27972,36851:29366,36852:30067,36853:31331,36854:33976,36855:35698,36856:37304,36857:37664,36858:22065,36859:22516,36860:39166,36928:25325,36929:26893,36930:27542,36931:29165,36932:32340,36933:32887,36934:33394,36935:35302,36936:39135,36937:34645,36938:36785,36939:23611,36940:20280,36941:20449,36942:20405,36943:21767,36944:23072,36945:23517,36946:23529,36947:24515,36948:24910,36949:25391,36950:26032,36951:26187,36952:26862,36953:27035,36954:28024,36955:28145,36956:30003,36957:30137,36958:30495,36959:31070,36960:31206,36961:32051,36962:33251,36963:33455,36964:34218,36965:35242,36966:35386,36967:36523,36968:36763,36969:36914,36970:37341,36971:38663,36972:20154,36973:20161,36974:20995,36975:22645,36976:22764,36977:23563,36978:29978,36979:23613,36980:33102,36981:35338,36982:36805,36983:38499,36984:38765,36985:31525,36986:35535,36987:38920,36988:37218,36989:22259,36990:21416,36992:36887,36993:21561,36994:22402,36995:24101,36996:25512,36997:27700,36998:28810,36999:30561,37e3:31883,37001:32736,37002:34928,37003:36930,37004:37204,37005:37648,37006:37656,37007:38543,37008:29790,37009:39620,37010:23815,37011:23913,37012:25968,37013:26530,37014:36264,37015:38619,37016:25454,37017:26441,37018:26905,37019:33733,37020:38935,37021:38592,37022:35070,37023:28548,37024:25722,37025:23544,37026:19990,37027:28716,37028:30045,37029:26159,37030:20932,37031:21046,37032:21218,37033:22995,37034:24449,37035:24615,37036:25104,37037:25919,37038:25972,37039:26143,37040:26228,37041:26866,37042:26646,37043:27491,37044:28165,37045:29298,37046:29983,37047:30427,37048:31934,37049:32854,37050:22768,37051:35069,37052:35199,37053:35488,37054:35475,37055:35531,37056:36893,37057:37266,37058:38738,37059:38745,37060:25993,37061:31246,37062:33030,37063:38587,37064:24109,37065:24796,37066:25114,37067:26021,37068:26132,37069:26512,37070:30707,37071:31309,37072:31821,37073:32318,37074:33034,37075:36012,37076:36196,37077:36321,37078:36447,37079:30889,37080:20999,37081:25305,37082:25509,37083:25666,37084:25240,37085:35373,37086:31363,37087:31680,37088:35500,37089:38634,37090:32118,37091:33292,37092:34633,37093:20185,37094:20808,37095:21315,37096:21344,37097:23459,37098:23554,37099:23574,37100:24029,37101:25126,37102:25159,37103:25776,37104:26643,37105:26676,37106:27849,37107:27973,37108:27927,37109:26579,37110:28508,37111:29006,37112:29053,37113:26059,37114:31359,37115:31661,37116:32218,37184:32330,37185:32680,37186:33146,37187:33307,37188:33337,37189:34214,37190:35438,37191:36046,37192:36341,37193:36984,37194:36983,37195:37549,37196:37521,37197:38275,37198:39854,37199:21069,37200:21892,37201:28472,37202:28982,37203:20840,37204:31109,37205:32341,37206:33203,37207:31950,37208:22092,37209:22609,37210:23720,37211:25514,37212:26366,37213:26365,37214:26970,37215:29401,37216:30095,37217:30094,37218:30990,37219:31062,37220:31199,37221:31895,37222:32032,37223:32068,37224:34311,37225:35380,37226:38459,37227:36961,37228:40736,37229:20711,37230:21109,37231:21452,37232:21474,37233:20489,37234:21930,37235:22766,37236:22863,37237:29245,37238:23435,37239:23652,37240:21277,37241:24803,37242:24819,37243:25436,37244:25475,37245:25407,37246:25531,37248:25805,37249:26089,37250:26361,37251:24035,37252:27085,37253:27133,37254:28437,37255:29157,37256:20105,37257:30185,37258:30456,37259:31379,37260:31967,37261:32207,37262:32156,37263:32865,37264:33609,37265:33624,37266:33900,37267:33980,37268:34299,37269:35013,37270:36208,37271:36865,37272:36973,37273:37783,37274:38684,37275:39442,37276:20687,37277:22679,37278:24974,37279:33235,37280:34101,37281:36104,37282:36896,37283:20419,37284:20596,37285:21063,37286:21363,37287:24687,37288:25417,37289:26463,37290:28204,37291:36275,37292:36895,37293:20439,37294:23646,37295:36042,37296:26063,37297:32154,37298:21330,37299:34966,37300:20854,37301:25539,37302:23384,37303:23403,37304:23562,37305:25613,37306:26449,37307:36956,37308:20182,37309:22810,37310:22826,37311:27760,37312:35409,37313:21822,37314:22549,37315:22949,37316:24816,37317:25171,37318:26561,37319:33333,37320:26965,37321:38464,37322:39364,37323:39464,37324:20307,37325:22534,37326:23550,37327:32784,37328:23729,37329:24111,37330:24453,37331:24608,37332:24907,37333:25140,37334:26367,37335:27888,37336:28382,37337:32974,37338:33151,37339:33492,37340:34955,37341:36024,37342:36864,37343:36910,37344:38538,37345:40667,37346:39899,37347:20195,37348:21488,37349:22823,37350:31532,37351:37261,37352:38988,37353:40441,37354:28381,37355:28711,37356:21331,37357:21828,37358:23429,37359:25176,37360:25246,37361:25299,37362:27810,37363:28655,37364:29730,37365:35351,37366:37944,37367:28609,37368:35582,37369:33592,37370:20967,37371:34552,37372:21482,37440:21481,37441:20294,37442:36948,37443:36784,37444:22890,37445:33073,37446:24061,37447:31466,37448:36799,37449:26842,37450:35895,37451:29432,37452:40008,37453:27197,37454:35504,37455:20025,37456:21336,37457:22022,37458:22374,37459:25285,37460:25506,37461:26086,37462:27470,37463:28129,37464:28251,37465:28845,37466:30701,37467:31471,37468:31658,37469:32187,37470:32829,37471:32966,37472:34507,37473:35477,37474:37723,37475:22243,37476:22727,37477:24382,37478:26029,37479:26262,37480:27264,37481:27573,37482:30007,37483:35527,37484:20516,37485:30693,37486:22320,37487:24347,37488:24677,37489:26234,37490:27744,37491:30196,37492:31258,37493:32622,37494:33268,37495:34584,37496:36933,37497:39347,37498:31689,37499:30044,37500:31481,37501:31569,37502:33988,37504:36880,37505:31209,37506:31378,37507:33590,37508:23265,37509:30528,37510:20013,37511:20210,37512:23449,37513:24544,37514:25277,37515:26172,37516:26609,37517:27880,37518:34411,37519:34935,37520:35387,37521:37198,37522:37619,37523:39376,37524:27159,37525:28710,37526:29482,37527:33511,37528:33879,37529:36015,37530:19969,37531:20806,37532:20939,37533:21899,37534:23541,37535:24086,37536:24115,37537:24193,37538:24340,37539:24373,37540:24427,37541:24500,37542:25074,37543:25361,37544:26274,37545:26397,37546:28526,37547:29266,37548:30010,37549:30522,37550:32884,37551:33081,37552:33144,37553:34678,37554:35519,37555:35548,37556:36229,37557:36339,37558:37530,37559:38263,37560:38914,37561:40165,37562:21189,37563:25431,37564:30452,37565:26389,37566:27784,37567:29645,37568:36035,37569:37806,37570:38515,37571:27941,37572:22684,37573:26894,37574:27084,37575:36861,37576:37786,37577:30171,37578:36890,37579:22618,37580:26626,37581:25524,37582:27131,37583:20291,37584:28460,37585:26584,37586:36795,37587:34086,37588:32180,37589:37716,37590:26943,37591:28528,37592:22378,37593:22775,37594:23340,37595:32044,37596:29226,37597:21514,37598:37347,37599:40372,37600:20141,37601:20302,37602:20572,37603:20597,37604:21059,37605:35998,37606:21576,37607:22564,37608:23450,37609:24093,37610:24213,37611:24237,37612:24311,37613:24351,37614:24716,37615:25269,37616:25402,37617:25552,37618:26799,37619:27712,37620:30855,37621:31118,37622:31243,37623:32224,37624:33351,37625:35330,37626:35558,37627:36420,37628:36883,37696:37048,37697:37165,37698:37336,37699:40718,37700:27877,37701:25688,37702:25826,37703:25973,37704:28404,37705:30340,37706:31515,37707:36969,37708:37841,37709:28346,37710:21746,37711:24505,37712:25764,37713:36685,37714:36845,37715:37444,37716:20856,37717:22635,37718:22825,37719:23637,37720:24215,37721:28155,37722:32399,37723:29980,37724:36028,37725:36578,37726:39003,37727:28857,37728:20253,37729:27583,37730:28593,37731:3e4,37732:38651,37733:20814,37734:21520,37735:22581,37736:22615,37737:22956,37738:23648,37739:24466,37740:26007,37741:26460,37742:28193,37743:30331,37744:33759,37745:36077,37746:36884,37747:37117,37748:37709,37749:30757,37750:30778,37751:21162,37752:24230,37753:22303,37754:22900,37755:24594,37756:20498,37757:20826,37758:20908,37760:20941,37761:20992,37762:21776,37763:22612,37764:22616,37765:22871,37766:23445,37767:23798,37768:23947,37769:24764,37770:25237,37771:25645,37772:26481,37773:26691,37774:26812,37775:26847,37776:30423,37777:28120,37778:28271,37779:28059,37780:28783,37781:29128,37782:24403,37783:30168,37784:31095,37785:31561,37786:31572,37787:31570,37788:31958,37789:32113,37790:21040,37791:33891,37792:34153,37793:34276,37794:35342,37795:35588,37796:35910,37797:36367,37798:36867,37799:36879,37800:37913,37801:38518,37802:38957,37803:39472,37804:38360,37805:20685,37806:21205,37807:21516,37808:22530,37809:23566,37810:24999,37811:25758,37812:27934,37813:30643,37814:31461,37815:33012,37816:33796,37817:36947,37818:37509,37819:23776,37820:40199,37821:21311,37822:24471,37823:24499,37824:28060,37825:29305,37826:30563,37827:31167,37828:31716,37829:27602,37830:29420,37831:35501,37832:26627,37833:27233,37834:20984,37835:31361,37836:26932,37837:23626,37838:40182,37839:33515,37840:23493,37841:37193,37842:28702,37843:22136,37844:23663,37845:24775,37846:25958,37847:27788,37848:35930,37849:36929,37850:38931,37851:21585,37852:26311,37853:37389,37854:22856,37855:37027,37856:20869,37857:20045,37858:20970,37859:34201,37860:35598,37861:28760,37862:25466,37863:37707,37864:26978,37865:39348,37866:32260,37867:30071,37868:21335,37869:26976,37870:36575,37871:38627,37872:27741,37873:20108,37874:23612,37875:24336,37876:36841,37877:21250,37878:36049,37879:32905,37880:34425,37881:24319,37882:26085,37883:20083,37884:20837,37952:22914,37953:23615,37954:38894,37955:20219,37956:22922,37957:24525,37958:35469,37959:28641,37960:31152,37961:31074,37962:23527,37963:33905,37964:29483,37965:29105,37966:24180,37967:24565,37968:25467,37969:25754,37970:29123,37971:31896,37972:20035,37973:24316,37974:20043,37975:22492,37976:22178,37977:24745,37978:28611,37979:32013,37980:33021,37981:33075,37982:33215,37983:36786,37984:35223,37985:34468,37986:24052,37987:25226,37988:25773,37989:35207,37990:26487,37991:27874,37992:27966,37993:29750,37994:30772,37995:23110,37996:32629,37997:33453,37998:39340,37999:20467,38e3:24259,38001:25309,38002:25490,38003:25943,38004:26479,38005:30403,38006:29260,38007:32972,38008:32954,38009:36649,38010:37197,38011:20493,38012:22521,38013:23186,38014:26757,38016:26995,38017:29028,38018:29437,38019:36023,38020:22770,38021:36064,38022:38506,38023:36889,38024:34687,38025:31204,38026:30695,38027:33833,38028:20271,38029:21093,38030:21338,38031:25293,38032:26575,38033:27850,38034:30333,38035:31636,38036:31893,38037:33334,38038:34180,38039:36843,38040:26333,38041:28448,38042:29190,38043:32283,38044:33707,38045:39361,38046:40614,38047:20989,38048:31665,38049:30834,38050:31672,38051:32903,38052:31560,38053:27368,38054:24161,38055:32908,38056:30033,38057:30048,38058:20843,38059:37474,38060:28300,38061:30330,38062:37271,38063:39658,38064:20240,38065:32624,38066:25244,38067:31567,38068:38309,38069:40169,38070:22138,38071:22617,38072:34532,38073:38588,38074:20276,38075:21028,38076:21322,38077:21453,38078:21467,38079:24070,38080:25644,38081:26001,38082:26495,38083:27710,38084:27726,38085:29256,38086:29359,38087:29677,38088:30036,38089:32321,38090:33324,38091:34281,38092:36009,38093:31684,38094:37318,38095:29033,38096:38930,38097:39151,38098:25405,38099:26217,38100:30058,38101:30436,38102:30928,38103:34115,38104:34542,38105:21290,38106:21329,38107:21542,38108:22915,38109:24199,38110:24444,38111:24754,38112:25161,38113:25209,38114:25259,38115:26e3,38116:27604,38117:27852,38118:30130,38119:30382,38120:30865,38121:31192,38122:32203,38123:32631,38124:32933,38125:34987,38126:35513,38127:36027,38128:36991,38129:38750,38130:39131,38131:27147,38132:31800,38133:20633,38134:23614,38135:24494,38136:26503,38137:27608,38138:29749,38139:30473,38140:32654,38208:40763,38209:26570,38210:31255,38211:21305,38212:30091,38213:39661,38214:24422,38215:33181,38216:33777,38217:32920,38218:24380,38219:24517,38220:30050,38221:31558,38222:36924,38223:26727,38224:23019,38225:23195,38226:32016,38227:30334,38228:35628,38229:20469,38230:24426,38231:27161,38232:27703,38233:28418,38234:29922,38235:31080,38236:34920,38237:35413,38238:35961,38239:24287,38240:25551,38241:30149,38242:31186,38243:33495,38244:37672,38245:37618,38246:33948,38247:34541,38248:39981,38249:21697,38250:24428,38251:25996,38252:27996,38253:28693,38254:36007,38255:36051,38256:38971,38257:25935,38258:29942,38259:19981,38260:20184,38261:22496,38262:22827,38263:23142,38264:23500,38265:20904,38266:24067,38267:24220,38268:24598,38269:25206,38270:25975,38272:26023,38273:26222,38274:28014,38275:29238,38276:31526,38277:33104,38278:33178,38279:33433,38280:35676,38281:36e3,38282:36070,38283:36212,38284:38428,38285:38468,38286:20398,38287:25771,38288:27494,38289:33310,38290:33889,38291:34154,38292:37096,38293:23553,38294:26963,38295:39080,38296:33914,38297:34135,38298:20239,38299:21103,38300:24489,38301:24133,38302:26381,38303:31119,38304:33145,38305:35079,38306:35206,38307:28149,38308:24343,38309:25173,38310:27832,38311:20175,38312:29289,38313:39826,38314:20998,38315:21563,38316:22132,38317:22707,38318:24996,38319:25198,38320:28954,38321:22894,38322:31881,38323:31966,38324:32027,38325:38640,38326:25991,38327:32862,38328:19993,38329:20341,38330:20853,38331:22592,38332:24163,38333:24179,38334:24330,38335:26564,38336:20006,38337:34109,38338:38281,38339:38491,38340:31859,38341:38913,38342:20731,38343:22721,38344:30294,38345:30887,38346:21029,38347:30629,38348:34065,38349:31622,38350:20559,38351:22793,38352:29255,38353:31687,38354:32232,38355:36794,38356:36820,38357:36941,38358:20415,38359:21193,38360:23081,38361:24321,38362:38829,38363:20445,38364:33303,38365:37610,38366:22275,38367:25429,38368:27497,38369:29995,38370:35036,38371:36628,38372:31298,38373:21215,38374:22675,38375:24917,38376:25098,38377:26286,38378:27597,38379:31807,38380:33769,38381:20515,38382:20472,38383:21253,38384:21574,38385:22577,38386:22857,38387:23453,38388:23792,38389:23791,38390:23849,38391:24214,38392:25265,38393:25447,38394:25918,38395:26041,38396:26379,38464:27861,38465:27873,38466:28921,38467:30770,38468:32299,38469:32990,38470:33459,38471:33804,38472:34028,38473:34562,38474:35090,38475:35370,38476:35914,38477:37030,38478:37586,38479:39165,38480:40179,38481:40300,38482:20047,38483:20129,38484:20621,38485:21078,38486:22346,38487:22952,38488:24125,38489:24536,38490:24537,38491:25151,38492:26292,38493:26395,38494:26576,38495:26834,38496:20882,38497:32033,38498:32938,38499:33192,38500:35584,38501:35980,38502:36031,38503:37502,38504:38450,38505:21536,38506:38956,38507:21271,38508:20693,38509:21340,38510:22696,38511:25778,38512:26420,38513:29287,38514:30566,38515:31302,38516:37350,38517:21187,38518:27809,38519:27526,38520:22528,38521:24140,38522:22868,38523:26412,38524:32763,38525:20961,38526:30406,38528:25705,38529:30952,38530:39764,38531:40635,38532:22475,38533:22969,38534:26151,38535:26522,38536:27598,38537:21737,38538:27097,38539:24149,38540:33180,38541:26517,38542:39850,38543:26622,38544:40018,38545:26717,38546:20134,38547:20451,38548:21448,38549:25273,38550:26411,38551:27819,38552:36804,38553:20397,38554:32365,38555:40639,38556:19975,38557:24930,38558:28288,38559:28459,38560:34067,38561:21619,38562:26410,38563:39749,38564:24051,38565:31637,38566:23724,38567:23494,38568:34588,38569:28234,38570:34001,38571:31252,38572:33032,38573:22937,38574:31885,38575:27665,38576:30496,38577:21209,38578:22818,38579:28961,38580:29279,38581:30683,38582:38695,38583:40289,38584:26891,38585:23167,38586:23064,38587:20901,38588:21517,38589:21629,38590:26126,38591:30431,38592:36855,38593:37528,38594:40180,38595:23018,38596:29277,38597:28357,38598:20813,38599:26825,38600:32191,38601:32236,38602:38754,38603:40634,38604:25720,38605:27169,38606:33538,38607:22916,38608:23391,38609:27611,38610:29467,38611:30450,38612:32178,38613:32791,38614:33945,38615:20786,38616:26408,38617:40665,38618:30446,38619:26466,38620:21247,38621:39173,38622:23588,38623:25147,38624:31870,38625:36016,38626:21839,38627:24758,38628:32011,38629:38272,38630:21249,38631:20063,38632:20918,38633:22812,38634:29242,38635:32822,38636:37326,38637:24357,38638:30690,38639:21380,38640:24441,38641:32004,38642:34220,38643:35379,38644:36493,38645:38742,38646:26611,38647:34222,38648:37971,38649:24841,38650:24840,38651:27833,38652:30290,38720:35565,38721:36664,38722:21807,38723:20305,38724:20778,38725:21191,38726:21451,38727:23461,38728:24189,38729:24736,38730:24962,38731:25558,38732:26377,38733:26586,38734:28263,38735:28044,38736:29494,38737:29495,38738:30001,38739:31056,38740:35029,38741:35480,38742:36938,38743:37009,38744:37109,38745:38596,38746:34701,38747:22805,38748:20104,38749:20313,38750:19982,38751:35465,38752:36671,38753:38928,38754:20653,38755:24188,38756:22934,38757:23481,38758:24248,38759:25562,38760:25594,38761:25793,38762:26332,38763:26954,38764:27096,38765:27915,38766:28342,38767:29076,38768:29992,38769:31407,38770:32650,38771:32768,38772:33865,38773:33993,38774:35201,38775:35617,38776:36362,38777:36965,38778:38525,38779:39178,38780:24958,38781:25233,38782:27442,38784:27779,38785:28020,38786:32716,38787:32764,38788:28096,38789:32645,38790:34746,38791:35064,38792:26469,38793:33713,38794:38972,38795:38647,38796:27931,38797:32097,38798:33853,38799:37226,38800:20081,38801:21365,38802:23888,38803:27396,38804:28651,38805:34253,38806:34349,38807:35239,38808:21033,38809:21519,38810:23653,38811:26446,38812:26792,38813:29702,38814:29827,38815:30178,38816:35023,38817:35041,38818:37324,38819:38626,38820:38520,38821:24459,38822:29575,38823:31435,38824:33870,38825:25504,38826:30053,38827:21129,38828:27969,38829:28316,38830:29705,38831:30041,38832:30827,38833:31890,38834:38534,38835:31452,38836:40845,38837:20406,38838:24942,38839:26053,38840:34396,38841:20102,38842:20142,38843:20698,38844:20001,38845:20940,38846:23534,38847:26009,38848:26753,38849:28092,38850:29471,38851:30274,38852:30637,38853:31260,38854:31975,38855:33391,38856:35538,38857:36988,38858:37327,38859:38517,38860:38936,38861:21147,38862:32209,38863:20523,38864:21400,38865:26519,38866:28107,38867:29136,38868:29747,38869:33256,38870:36650,38871:38563,38872:40023,38873:40607,38874:29792,38875:22593,38876:28057,38877:32047,38878:39006,38879:20196,38880:20278,38881:20363,38882:20919,38883:21169,38884:23994,38885:24604,38886:29618,38887:31036,38888:33491,38889:37428,38890:38583,38891:38646,38892:38666,38893:40599,38894:40802,38895:26278,38896:27508,38897:21015,38898:21155,38899:28872,38900:35010,38901:24265,38902:24651,38903:24976,38904:28451,38905:29001,38906:31806,38907:32244,38908:32879,38976:34030,38977:36899,38978:37676,38979:21570,38980:39791,38981:27347,38982:28809,38983:36034,38984:36335,38985:38706,38986:21172,38987:23105,38988:24266,38989:24324,38990:26391,38991:27004,38992:27028,38993:28010,38994:28431,38995:29282,38996:29436,38997:31725,38998:32769,38999:32894,39e3:34635,39001:37070,39002:20845,39003:40595,39004:31108,39005:32907,39006:37682,39007:35542,39008:20525,39009:21644,39010:35441,39011:27498,39012:36036,39013:33031,39014:24785,39015:26528,39016:40434,39017:20121,39018:20120,39019:39952,39020:35435,39021:34241,39022:34152,39023:26880,39024:28286,39025:30871,39026:33109,39071:24332,39072:19984,39073:19989,39074:20010,39075:20017,39076:20022,39077:20028,39078:20031,39079:20034,39080:20054,39081:20056,39082:20098,39083:20101,39084:35947,39085:20106,39086:33298,39087:24333,39088:20110,39089:20126,39090:20127,39091:20128,39092:20130,39093:20144,39094:20147,39095:20150,39096:20174,39097:20173,39098:20164,39099:20166,39100:20162,39101:20183,39102:20190,39103:20205,39104:20191,39105:20215,39106:20233,39107:20314,39108:20272,39109:20315,39110:20317,39111:20311,39112:20295,39113:20342,39114:20360,39115:20367,39116:20376,39117:20347,39118:20329,39119:20336,39120:20369,39121:20335,39122:20358,39123:20374,39124:20760,39125:20436,39126:20447,39127:20430,39128:20440,39129:20443,39130:20433,39131:20442,39132:20432,39133:20452,39134:20453,39135:20506,39136:20520,39137:20500,39138:20522,39139:20517,39140:20485,39141:20252,39142:20470,39143:20513,39144:20521,39145:20524,39146:20478,39147:20463,39148:20497,39149:20486,39150:20547,39151:20551,39152:26371,39153:20565,39154:20560,39155:20552,39156:20570,39157:20566,39158:20588,39159:20600,39160:20608,39161:20634,39162:20613,39163:20660,39164:20658,39232:20681,39233:20682,39234:20659,39235:20674,39236:20694,39237:20702,39238:20709,39239:20717,39240:20707,39241:20718,39242:20729,39243:20725,39244:20745,39245:20737,39246:20738,39247:20758,39248:20757,39249:20756,39250:20762,39251:20769,39252:20794,39253:20791,39254:20796,39255:20795,39256:20799,39257:20800,39258:20818,39259:20812,39260:20820,39261:20834,39262:31480,39263:20841,39264:20842,39265:20846,39266:20864,39267:20866,39268:22232,39269:20876,39270:20873,39271:20879,39272:20881,39273:20883,39274:20885,39275:20886,39276:20900,39277:20902,39278:20898,39279:20905,39280:20906,39281:20907,39282:20915,39283:20913,39284:20914,39285:20912,39286:20917,39287:20925,39288:20933,39289:20937,39290:20955,39291:20960,39292:34389,39293:20969,39294:20973,39296:20976,39297:20981,39298:20990,39299:20996,39300:21003,39301:21012,39302:21006,39303:21031,39304:21034,39305:21038,39306:21043,39307:21049,39308:21071,39309:21060,39310:21067,39311:21068,39312:21086,39313:21076,39314:21098,39315:21108,39316:21097,39317:21107,39318:21119,39319:21117,39320:21133,39321:21140,39322:21138,39323:21105,39324:21128,39325:21137,39326:36776,39327:36775,39328:21164,39329:21165,39330:21180,39331:21173,39332:21185,39333:21197,39334:21207,39335:21214,39336:21219,39337:21222,39338:39149,39339:21216,39340:21235,39341:21237,39342:21240,39343:21241,39344:21254,39345:21256,39346:30008,39347:21261,39348:21264,39349:21263,39350:21269,39351:21274,39352:21283,39353:21295,39354:21297,39355:21299,39356:21304,39357:21312,39358:21318,39359:21317,39360:19991,39361:21321,39362:21325,39363:20950,39364:21342,39365:21353,39366:21358,39367:22808,39368:21371,39369:21367,39370:21378,39371:21398,39372:21408,39373:21414,39374:21413,39375:21422,39376:21424,39377:21430,39378:21443,39379:31762,39380:38617,39381:21471,39382:26364,39383:29166,39384:21486,39385:21480,39386:21485,39387:21498,39388:21505,39389:21565,39390:21568,39391:21548,39392:21549,39393:21564,39394:21550,39395:21558,39396:21545,39397:21533,39398:21582,39399:21647,39400:21621,39401:21646,39402:21599,39403:21617,39404:21623,39405:21616,39406:21650,39407:21627,39408:21632,39409:21622,39410:21636,39411:21648,39412:21638,39413:21703,39414:21666,39415:21688,39416:21669,39417:21676,39418:21700,39419:21704,39420:21672,39488:21675,39489:21698,39490:21668,39491:21694,39492:21692,39493:21720,39494:21733,39495:21734,39496:21775,39497:21780,39498:21757,39499:21742,39500:21741,39501:21754,39502:21730,39503:21817,39504:21824,39505:21859,39506:21836,39507:21806,39508:21852,39509:21829,39510:21846,39511:21847,39512:21816,39513:21811,39514:21853,39515:21913,39516:21888,39517:21679,39518:21898,39519:21919,39520:21883,39521:21886,39522:21912,39523:21918,39524:21934,39525:21884,39526:21891,39527:21929,39528:21895,39529:21928,39530:21978,39531:21957,39532:21983,39533:21956,39534:21980,39535:21988,39536:21972,39537:22036,39538:22007,39539:22038,39540:22014,39541:22013,39542:22043,39543:22009,39544:22094,39545:22096,39546:29151,39547:22068,39548:22070,39549:22066,39550:22072,39552:22123,39553:22116,39554:22063,39555:22124,39556:22122,39557:22150,39558:22144,39559:22154,39560:22176,39561:22164,39562:22159,39563:22181,39564:22190,39565:22198,39566:22196,39567:22210,39568:22204,39569:22209,39570:22211,39571:22208,39572:22216,39573:22222,39574:22225,39575:22227,39576:22231,39577:22254,39578:22265,39579:22272,39580:22271,39581:22276,39582:22281,39583:22280,39584:22283,39585:22285,39586:22291,39587:22296,39588:22294,39589:21959,39590:22300,39591:22310,39592:22327,39593:22328,39594:22350,39595:22331,39596:22336,39597:22351,39598:22377,39599:22464,39600:22408,39601:22369,39602:22399,39603:22409,39604:22419,39605:22432,39606:22451,39607:22436,39608:22442,39609:22448,39610:22467,39611:22470,39612:22484,39613:22482,39614:22483,39615:22538,39616:22486,39617:22499,39618:22539,39619:22553,39620:22557,39621:22642,39622:22561,39623:22626,39624:22603,39625:22640,39626:27584,39627:22610,39628:22589,39629:22649,39630:22661,39631:22713,39632:22687,39633:22699,39634:22714,39635:22750,39636:22715,39637:22712,39638:22702,39639:22725,39640:22739,39641:22737,39642:22743,39643:22745,39644:22744,39645:22757,39646:22748,39647:22756,39648:22751,39649:22767,39650:22778,39651:22777,39652:22779,39653:22780,39654:22781,39655:22786,39656:22794,39657:22800,39658:22811,39659:26790,39660:22821,39661:22828,39662:22829,39663:22834,39664:22840,39665:22846,39666:31442,39667:22869,39668:22864,39669:22862,39670:22874,39671:22872,39672:22882,39673:22880,39674:22887,39675:22892,39676:22889,39744:22904,39745:22913,39746:22941,39747:20318,39748:20395,39749:22947,39750:22962,39751:22982,39752:23016,39753:23004,39754:22925,39755:23001,39756:23002,39757:23077,39758:23071,39759:23057,39760:23068,39761:23049,39762:23066,39763:23104,39764:23148,39765:23113,39766:23093,39767:23094,39768:23138,39769:23146,39770:23194,39771:23228,39772:23230,39773:23243,39774:23234,39775:23229,39776:23267,39777:23255,39778:23270,39779:23273,39780:23254,39781:23290,39782:23291,39783:23308,39784:23307,39785:23318,39786:23346,39787:23248,39788:23338,39789:23350,39790:23358,39791:23363,39792:23365,39793:23360,39794:23377,39795:23381,39796:23386,39797:23387,39798:23397,39799:23401,39800:23408,39801:23411,39802:23413,39803:23416,39804:25992,39805:23418,39806:23424,39808:23427,39809:23462,39810:23480,39811:23491,39812:23495,39813:23497,39814:23508,39815:23504,39816:23524,39817:23526,39818:23522,39819:23518,39820:23525,39821:23531,39822:23536,39823:23542,39824:23539,39825:23557,39826:23559,39827:23560,39828:23565,39829:23571,39830:23584,39831:23586,39832:23592,39833:23608,39834:23609,39835:23617,39836:23622,39837:23630,39838:23635,39839:23632,39840:23631,39841:23409,39842:23660,39843:23662,39844:20066,39845:23670,39846:23673,39847:23692,39848:23697,39849:23700,39850:22939,39851:23723,39852:23739,39853:23734,39854:23740,39855:23735,39856:23749,39857:23742,39858:23751,39859:23769,39860:23785,39861:23805,39862:23802,39863:23789,39864:23948,39865:23786,39866:23819,39867:23829,39868:23831,39869:23900,39870:23839,39871:23835,39872:23825,39873:23828,39874:23842,39875:23834,39876:23833,39877:23832,39878:23884,39879:23890,39880:23886,39881:23883,39882:23916,39883:23923,39884:23926,39885:23943,39886:23940,39887:23938,39888:23970,39889:23965,39890:23980,39891:23982,39892:23997,39893:23952,39894:23991,39895:23996,39896:24009,39897:24013,39898:24019,39899:24018,39900:24022,39901:24027,39902:24043,39903:24050,39904:24053,39905:24075,39906:24090,39907:24089,39908:24081,39909:24091,39910:24118,39911:24119,39912:24132,39913:24131,39914:24128,39915:24142,39916:24151,39917:24148,39918:24159,39919:24162,39920:24164,39921:24135,39922:24181,39923:24182,39924:24186,39925:40636,39926:24191,39927:24224,39928:24257,39929:24258,39930:24264,39931:24272,39932:24271,4e4:24278,40001:24291,40002:24285,40003:24282,40004:24283,40005:24290,40006:24289,40007:24296,40008:24297,40009:24300,40010:24305,40011:24307,40012:24304,40013:24308,40014:24312,40015:24318,40016:24323,40017:24329,40018:24413,40019:24412,40020:24331,40021:24337,40022:24342,40023:24361,40024:24365,40025:24376,40026:24385,40027:24392,40028:24396,40029:24398,40030:24367,40031:24401,40032:24406,40033:24407,40034:24409,40035:24417,40036:24429,40037:24435,40038:24439,40039:24451,40040:24450,40041:24447,40042:24458,40043:24456,40044:24465,40045:24455,40046:24478,40047:24473,40048:24472,40049:24480,40050:24488,40051:24493,40052:24508,40053:24534,40054:24571,40055:24548,40056:24568,40057:24561,40058:24541,40059:24755,40060:24575,40061:24609,40062:24672,40064:24601,40065:24592,40066:24617,40067:24590,40068:24625,40069:24603,40070:24597,40071:24619,40072:24614,40073:24591,40074:24634,40075:24666,40076:24641,40077:24682,40078:24695,40079:24671,40080:24650,40081:24646,40082:24653,40083:24675,40084:24643,40085:24676,40086:24642,40087:24684,40088:24683,40089:24665,40090:24705,40091:24717,40092:24807,40093:24707,40094:24730,40095:24708,40096:24731,40097:24726,40098:24727,40099:24722,40100:24743,40101:24715,40102:24801,40103:24760,40104:24800,40105:24787,40106:24756,40107:24560,40108:24765,40109:24774,40110:24757,40111:24792,40112:24909,40113:24853,40114:24838,40115:24822,40116:24823,40117:24832,40118:24820,40119:24826,40120:24835,40121:24865,40122:24827,40123:24817,40124:24845,40125:24846,40126:24903,40127:24894,40128:24872,40129:24871,40130:24906,40131:24895,40132:24892,40133:24876,40134:24884,40135:24893,40136:24898,40137:24900,40138:24947,40139:24951,40140:24920,40141:24921,40142:24922,40143:24939,40144:24948,40145:24943,40146:24933,40147:24945,40148:24927,40149:24925,40150:24915,40151:24949,40152:24985,40153:24982,40154:24967,40155:25004,40156:24980,40157:24986,40158:24970,40159:24977,40160:25003,40161:25006,40162:25036,40163:25034,40164:25033,40165:25079,40166:25032,40167:25027,40168:25030,40169:25018,40170:25035,40171:32633,40172:25037,40173:25062,40174:25059,40175:25078,40176:25082,40177:25076,40178:25087,40179:25085,40180:25084,40181:25086,40182:25088,40183:25096,40184:25097,40185:25101,40186:25100,40187:25108,40188:25115,40256:25118,40257:25121,40258:25130,40259:25134,40260:25136,40261:25138,40262:25139,40263:25153,40264:25166,40265:25182,40266:25187,40267:25179,40268:25184,40269:25192,40270:25212,40271:25218,40272:25225,40273:25214,40274:25234,40275:25235,40276:25238,40277:25300,40278:25219,40279:25236,40280:25303,40281:25297,40282:25275,40283:25295,40284:25343,40285:25286,40286:25812,40287:25288,40288:25308,40289:25292,40290:25290,40291:25282,40292:25287,40293:25243,40294:25289,40295:25356,40296:25326,40297:25329,40298:25383,40299:25346,40300:25352,40301:25327,40302:25333,40303:25424,40304:25406,40305:25421,40306:25628,40307:25423,40308:25494,40309:25486,40310:25472,40311:25515,40312:25462,40313:25507,40314:25487,40315:25481,40316:25503,40317:25525,40318:25451,40320:25449,40321:25534,40322:25577,40323:25536,40324:25542,40325:25571,40326:25545,40327:25554,40328:25590,40329:25540,40330:25622,40331:25652,40332:25606,40333:25619,40334:25638,40335:25654,40336:25885,40337:25623,40338:25640,40339:25615,40340:25703,40341:25711,40342:25718,40343:25678,40344:25898,40345:25749,40346:25747,40347:25765,40348:25769,40349:25736,40350:25788,40351:25818,40352:25810,40353:25797,40354:25799,40355:25787,40356:25816,40357:25794,40358:25841,40359:25831,40360:33289,40361:25824,40362:25825,40363:25260,40364:25827,40365:25839,40366:25900,40367:25846,40368:25844,40369:25842,40370:25850,40371:25856,40372:25853,40373:25880,40374:25884,40375:25861,40376:25892,40377:25891,40378:25899,40379:25908,40380:25909,40381:25911,40382:25910,40383:25912,40384:30027,40385:25928,40386:25942,40387:25941,40388:25933,40389:25944,40390:25950,40391:25949,40392:25970,40393:25976,40394:25986,40395:25987,40396:35722,40397:26011,40398:26015,40399:26027,40400:26039,40401:26051,40402:26054,40403:26049,40404:26052,40405:26060,40406:26066,40407:26075,40408:26073,40409:26080,40410:26081,40411:26097,40412:26482,40413:26122,40414:26115,40415:26107,40416:26483,40417:26165,40418:26166,40419:26164,40420:26140,40421:26191,40422:26180,40423:26185,40424:26177,40425:26206,40426:26205,40427:26212,40428:26215,40429:26216,40430:26207,40431:26210,40432:26224,40433:26243,40434:26248,40435:26254,40436:26249,40437:26244,40438:26264,40439:26269,40440:26305,40441:26297,40442:26313,40443:26302,40444:26300,40512:26308,40513:26296,40514:26326,40515:26330,40516:26336,40517:26175,40518:26342,40519:26345,40520:26352,40521:26357,40522:26359,40523:26383,40524:26390,40525:26398,40526:26406,40527:26407,40528:38712,40529:26414,40530:26431,40531:26422,40532:26433,40533:26424,40534:26423,40535:26438,40536:26462,40537:26464,40538:26457,40539:26467,40540:26468,40541:26505,40542:26480,40543:26537,40544:26492,40545:26474,40546:26508,40547:26507,40548:26534,40549:26529,40550:26501,40551:26551,40552:26607,40553:26548,40554:26604,40555:26547,40556:26601,40557:26552,40558:26596,40559:26590,40560:26589,40561:26594,40562:26606,40563:26553,40564:26574,40565:26566,40566:26599,40567:27292,40568:26654,40569:26694,40570:26665,40571:26688,40572:26701,40573:26674,40574:26702,40576:26803,40577:26667,40578:26713,40579:26723,40580:26743,40581:26751,40582:26783,40583:26767,40584:26797,40585:26772,40586:26781,40587:26779,40588:26755,40589:27310,40590:26809,40591:26740,40592:26805,40593:26784,40594:26810,40595:26895,40596:26765,40597:26750,40598:26881,40599:26826,40600:26888,40601:26840,40602:26914,40603:26918,40604:26849,40605:26892,40606:26829,40607:26836,40608:26855,40609:26837,40610:26934,40611:26898,40612:26884,40613:26839,40614:26851,40615:26917,40616:26873,40617:26848,40618:26863,40619:26920,40620:26922,40621:26906,40622:26915,40623:26913,40624:26822,40625:27001,40626:26999,40627:26972,40628:27e3,40629:26987,40630:26964,40631:27006,40632:26990,40633:26937,40634:26996,40635:26941,40636:26969,40637:26928,40638:26977,40639:26974,40640:26973,40641:27009,40642:26986,40643:27058,40644:27054,40645:27088,40646:27071,40647:27073,40648:27091,40649:27070,40650:27086,40651:23528,40652:27082,40653:27101,40654:27067,40655:27075,40656:27047,40657:27182,40658:27025,40659:27040,40660:27036,40661:27029,40662:27060,40663:27102,40664:27112,40665:27138,40666:27163,40667:27135,40668:27402,40669:27129,40670:27122,40671:27111,40672:27141,40673:27057,40674:27166,40675:27117,40676:27156,40677:27115,40678:27146,40679:27154,40680:27329,40681:27171,40682:27155,40683:27204,40684:27148,40685:27250,40686:27190,40687:27256,40688:27207,40689:27234,40690:27225,40691:27238,40692:27208,40693:27192,40694:27170,40695:27280,40696:27277,40697:27296,40698:27268,40699:27298,40700:27299,40768:27287,40769:34327,40770:27323,40771:27331,40772:27330,40773:27320,40774:27315,40775:27308,40776:27358,40777:27345,40778:27359,40779:27306,40780:27354,40781:27370,40782:27387,40783:27397,40784:34326,40785:27386,40786:27410,40787:27414,40788:39729,40789:27423,40790:27448,40791:27447,40792:30428,40793:27449,40794:39150,40795:27463,40796:27459,40797:27465,40798:27472,40799:27481,40800:27476,40801:27483,40802:27487,40803:27489,40804:27512,40805:27513,40806:27519,40807:27520,40808:27524,40809:27523,40810:27533,40811:27544,40812:27541,40813:27550,40814:27556,40815:27562,40816:27563,40817:27567,40818:27570,40819:27569,40820:27571,40821:27575,40822:27580,40823:27590,40824:27595,40825:27603,40826:27615,40827:27628,40828:27627,40829:27635,40830:27631,40832:40638,40833:27656,40834:27667,40835:27668,40836:27675,40837:27684,40838:27683,40839:27742,40840:27733,40841:27746,40842:27754,40843:27778,40844:27789,40845:27802,40846:27777,40847:27803,40848:27774,40849:27752,40850:27763,40851:27794,40852:27792,40853:27844,40854:27889,40855:27859,40856:27837,40857:27863,40858:27845,40859:27869,40860:27822,40861:27825,40862:27838,40863:27834,40864:27867,40865:27887,40866:27865,40867:27882,40868:27935,40869:34893,40870:27958,40871:27947,40872:27965,40873:27960,40874:27929,40875:27957,40876:27955,40877:27922,40878:27916,40879:28003,40880:28051,40881:28004,40882:27994,40883:28025,40884:27993,40885:28046,40886:28053,40887:28644,40888:28037,40889:28153,40890:28181,40891:28170,40892:28085,40893:28103,40894:28134,40895:28088,40896:28102,40897:28140,40898:28126,40899:28108,40900:28136,40901:28114,40902:28101,40903:28154,40904:28121,40905:28132,40906:28117,40907:28138,40908:28142,40909:28205,40910:28270,40911:28206,40912:28185,40913:28274,40914:28255,40915:28222,40916:28195,40917:28267,40918:28203,40919:28278,40920:28237,40921:28191,40922:28227,40923:28218,40924:28238,40925:28196,40926:28415,40927:28189,40928:28216,40929:28290,40930:28330,40931:28312,40932:28361,40933:28343,40934:28371,40935:28349,40936:28335,40937:28356,40938:28338,40939:28372,40940:28373,40941:28303,40942:28325,40943:28354,40944:28319,40945:28481,40946:28433,40947:28748,40948:28396,40949:28408,40950:28414,40951:28479,40952:28402,40953:28465,40954:28399,40955:28466,40956:28364,161:65377,162:65378,163:65379,164:65380,165:65381,166:65382,167:65383,168:65384,169:65385,170:65386,171:65387,172:65388,173:65389,174:65390,175:65391,176:65392,177:65393,178:65394,179:65395,180:65396,181:65397,182:65398,183:65399,184:65400,185:65401,186:65402,187:65403,188:65404,189:65405,190:65406,191:65407,192:65408,193:65409,194:65410,195:65411,196:65412,197:65413,198:65414,199:65415,200:65416,201:65417,202:65418,203:65419,204:65420,205:65421,206:65422,207:65423,208:65424,209:65425,210:65426,211:65427,212:65428,213:65429,214:65430,215:65431,216:65432,217:65433,218:65434,219:65435,220:65436,221:65437,222:65438,223:65439,57408:28478,57409:28435,57410:28407,57411:28550,57412:28538,57413:28536,57414:28545,57415:28544,57416:28527,57417:28507,57418:28659,57419:28525,57420:28546,57421:28540,57422:28504,57423:28558,57424:28561,57425:28610,57426:28518,57427:28595,57428:28579,57429:28577,57430:28580,57431:28601,57432:28614,57433:28586,57434:28639,57435:28629,57436:28652,57437:28628,57438:28632,57439:28657,57440:28654,57441:28635,57442:28681,57443:28683,57444:28666,57445:28689,57446:28673,57447:28687,57448:28670,57449:28699,57450:28698,57451:28532,57452:28701,57453:28696,57454:28703,57455:28720,57456:28734,57457:28722,57458:28753,57459:28771,57460:28825,57461:28818,57462:28847,57463:28913,57464:28844,57465:28856,57466:28851,57467:28846,57468:28895,57469:28875,57470:28893,57472:28889,57473:28937,57474:28925,57475:28956,57476:28953,57477:29029,57478:29013,57479:29064,57480:29030,57481:29026,57482:29004,57483:29014,57484:29036,57485:29071,57486:29179,57487:29060,57488:29077,57489:29096,57490:29100,57491:29143,57492:29113,57493:29118,57494:29138,57495:29129,57496:29140,57497:29134,57498:29152,57499:29164,57500:29159,57501:29173,57502:29180,57503:29177,57504:29183,57505:29197,57506:29200,57507:29211,57508:29224,57509:29229,57510:29228,57511:29232,57512:29234,57513:29243,57514:29244,57515:29247,57516:29248,57517:29254,57518:29259,57519:29272,57520:29300,57521:29310,57522:29314,57523:29313,57524:29319,57525:29330,57526:29334,57527:29346,57528:29351,57529:29369,57530:29362,57531:29379,57532:29382,57533:29380,57534:29390,57535:29394,57536:29410,57537:29408,57538:29409,57539:29433,57540:29431,57541:20495,57542:29463,57543:29450,57544:29468,57545:29462,57546:29469,57547:29492,57548:29487,57549:29481,57550:29477,57551:29502,57552:29518,57553:29519,57554:40664,57555:29527,57556:29546,57557:29544,57558:29552,57559:29560,57560:29557,57561:29563,57562:29562,57563:29640,57564:29619,57565:29646,57566:29627,57567:29632,57568:29669,57569:29678,57570:29662,57571:29858,57572:29701,57573:29807,57574:29733,57575:29688,57576:29746,57577:29754,57578:29781,57579:29759,57580:29791,57581:29785,57582:29761,57583:29788,57584:29801,57585:29808,57586:29795,57587:29802,57588:29814,57589:29822,57590:29835,57591:29854,57592:29863,57593:29898,57594:29903,57595:29908,57596:29681,57664:29920,57665:29923,57666:29927,57667:29929,57668:29934,57669:29938,57670:29936,57671:29937,57672:29944,57673:29943,57674:29956,57675:29955,57676:29957,57677:29964,57678:29966,57679:29965,57680:29973,57681:29971,57682:29982,57683:29990,57684:29996,57685:30012,57686:30020,57687:30029,57688:30026,57689:30025,57690:30043,57691:30022,57692:30042,57693:30057,57694:30052,57695:30055,57696:30059,57697:30061,57698:30072,57699:30070,57700:30086,57701:30087,57702:30068,57703:30090,57704:30089,57705:30082,57706:30100,57707:30106,57708:30109,57709:30117,57710:30115,57711:30146,57712:30131,57713:30147,57714:30133,57715:30141,57716:30136,57717:30140,57718:30129,57719:30157,57720:30154,57721:30162,57722:30169,57723:30179,57724:30174,57725:30206,57726:30207,57728:30204,57729:30209,57730:30192,57731:30202,57732:30194,57733:30195,57734:30219,57735:30221,57736:30217,57737:30239,57738:30247,57739:30240,57740:30241,57741:30242,57742:30244,57743:30260,57744:30256,57745:30267,57746:30279,57747:30280,57748:30278,57749:30300,57750:30296,57751:30305,57752:30306,57753:30312,57754:30313,57755:30314,57756:30311,57757:30316,57758:30320,57759:30322,57760:30326,57761:30328,57762:30332,57763:30336,57764:30339,57765:30344,57766:30347,57767:30350,57768:30358,57769:30355,57770:30361,57771:30362,57772:30384,57773:30388,57774:30392,57775:30393,57776:30394,57777:30402,57778:30413,57779:30422,57780:30418,57781:30430,57782:30433,57783:30437,57784:30439,57785:30442,57786:34351,57787:30459,57788:30472,57789:30471,57790:30468,57791:30505,57792:30500,57793:30494,57794:30501,57795:30502,57796:30491,57797:30519,57798:30520,57799:30535,57800:30554,57801:30568,57802:30571,57803:30555,57804:30565,57805:30591,57806:30590,57807:30585,57808:30606,57809:30603,57810:30609,57811:30624,57812:30622,57813:30640,57814:30646,57815:30649,57816:30655,57817:30652,57818:30653,57819:30651,57820:30663,57821:30669,57822:30679,57823:30682,57824:30684,57825:30691,57826:30702,57827:30716,57828:30732,57829:30738,57830:31014,57831:30752,57832:31018,57833:30789,57834:30862,57835:30836,57836:30854,57837:30844,57838:30874,57839:30860,57840:30883,57841:30901,57842:30890,57843:30895,57844:30929,57845:30918,57846:30923,57847:30932,57848:30910,57849:30908,57850:30917,57851:30922,57852:30956,57920:30951,57921:30938,57922:30973,57923:30964,57924:30983,57925:30994,57926:30993,57927:31001,57928:31020,57929:31019,57930:31040,57931:31072,57932:31063,57933:31071,57934:31066,57935:31061,57936:31059,57937:31098,57938:31103,57939:31114,57940:31133,57941:31143,57942:40779,57943:31146,57944:31150,57945:31155,57946:31161,57947:31162,57948:31177,57949:31189,57950:31207,57951:31212,57952:31201,57953:31203,57954:31240,57955:31245,57956:31256,57957:31257,57958:31264,57959:31263,57960:31104,57961:31281,57962:31291,57963:31294,57964:31287,57965:31299,57966:31319,57967:31305,57968:31329,57969:31330,57970:31337,57971:40861,57972:31344,57973:31353,57974:31357,57975:31368,57976:31383,57977:31381,57978:31384,57979:31382,57980:31401,57981:31432,57982:31408,57984:31414,57985:31429,57986:31428,57987:31423,57988:36995,57989:31431,57990:31434,57991:31437,57992:31439,57993:31445,57994:31443,57995:31449,57996:31450,57997:31453,57998:31457,57999:31458,58e3:31462,58001:31469,58002:31472,58003:31490,58004:31503,58005:31498,58006:31494,58007:31539,58008:31512,58009:31513,58010:31518,58011:31541,58012:31528,58013:31542,58014:31568,58015:31610,58016:31492,58017:31565,58018:31499,58019:31564,58020:31557,58021:31605,58022:31589,58023:31604,58024:31591,58025:31600,58026:31601,58027:31596,58028:31598,58029:31645,58030:31640,58031:31647,58032:31629,58033:31644,58034:31642,58035:31627,58036:31634,58037:31631,58038:31581,58039:31641,58040:31691,58041:31681,58042:31692,58043:31695,58044:31668,58045:31686,58046:31709,58047:31721,58048:31761,58049:31764,58050:31718,58051:31717,58052:31840,58053:31744,58054:31751,58055:31763,58056:31731,58057:31735,58058:31767,58059:31757,58060:31734,58061:31779,58062:31783,58063:31786,58064:31775,58065:31799,58066:31787,58067:31805,58068:31820,58069:31811,58070:31828,58071:31823,58072:31808,58073:31824,58074:31832,58075:31839,58076:31844,58077:31830,58078:31845,58079:31852,58080:31861,58081:31875,58082:31888,58083:31908,58084:31917,58085:31906,58086:31915,58087:31905,58088:31912,58089:31923,58090:31922,58091:31921,58092:31918,58093:31929,58094:31933,58095:31936,58096:31941,58097:31938,58098:31960,58099:31954,58100:31964,58101:31970,58102:39739,58103:31983,58104:31986,58105:31988,58106:31990,58107:31994,58108:32006,58176:32002,58177:32028,58178:32021,58179:32010,58180:32069,58181:32075,58182:32046,58183:32050,58184:32063,58185:32053,58186:32070,58187:32115,58188:32086,58189:32078,58190:32114,58191:32104,58192:32110,58193:32079,58194:32099,58195:32147,58196:32137,58197:32091,58198:32143,58199:32125,58200:32155,58201:32186,58202:32174,58203:32163,58204:32181,58205:32199,58206:32189,58207:32171,58208:32317,58209:32162,58210:32175,58211:32220,58212:32184,58213:32159,58214:32176,58215:32216,58216:32221,58217:32228,58218:32222,58219:32251,58220:32242,58221:32225,58222:32261,58223:32266,58224:32291,58225:32289,58226:32274,58227:32305,58228:32287,58229:32265,58230:32267,58231:32290,58232:32326,58233:32358,58234:32315,58235:32309,58236:32313,58237:32323,58238:32311,58240:32306,58241:32314,58242:32359,58243:32349,58244:32342,58245:32350,58246:32345,58247:32346,58248:32377,58249:32362,58250:32361,58251:32380,58252:32379,58253:32387,58254:32213,58255:32381,58256:36782,58257:32383,58258:32392,58259:32393,58260:32396,58261:32402,58262:32400,58263:32403,58264:32404,58265:32406,58266:32398,58267:32411,58268:32412,58269:32568,58270:32570,58271:32581,58272:32588,58273:32589,58274:32590,58275:32592,58276:32593,58277:32597,58278:32596,58279:32600,58280:32607,58281:32608,58282:32616,58283:32617,58284:32615,58285:32632,58286:32642,58287:32646,58288:32643,58289:32648,58290:32647,58291:32652,58292:32660,58293:32670,58294:32669,58295:32666,58296:32675,58297:32687,58298:32690,58299:32697,58300:32686,58301:32694,58302:32696,58303:35697,58304:32709,58305:32710,58306:32714,58307:32725,58308:32724,58309:32737,58310:32742,58311:32745,58312:32755,58313:32761,58314:39132,58315:32774,58316:32772,58317:32779,58318:32786,58319:32792,58320:32793,58321:32796,58322:32801,58323:32808,58324:32831,58325:32827,58326:32842,58327:32838,58328:32850,58329:32856,58330:32858,58331:32863,58332:32866,58333:32872,58334:32883,58335:32882,58336:32880,58337:32886,58338:32889,58339:32893,58340:32895,58341:32900,58342:32902,58343:32901,58344:32923,58345:32915,58346:32922,58347:32941,58348:20880,58349:32940,58350:32987,58351:32997,58352:32985,58353:32989,58354:32964,58355:32986,58356:32982,58357:33033,58358:33007,58359:33009,58360:33051,58361:33065,58362:33059,58363:33071,58364:33099,58432:38539,58433:33094,58434:33086,58435:33107,58436:33105,58437:33020,58438:33137,58439:33134,58440:33125,58441:33126,58442:33140,58443:33155,58444:33160,58445:33162,58446:33152,58447:33154,58448:33184,58449:33173,58450:33188,58451:33187,58452:33119,58453:33171,58454:33193,58455:33200,58456:33205,58457:33214,58458:33208,58459:33213,58460:33216,58461:33218,58462:33210,58463:33225,58464:33229,58465:33233,58466:33241,58467:33240,58468:33224,58469:33242,58470:33247,58471:33248,58472:33255,58473:33274,58474:33275,58475:33278,58476:33281,58477:33282,58478:33285,58479:33287,58480:33290,58481:33293,58482:33296,58483:33302,58484:33321,58485:33323,58486:33336,58487:33331,58488:33344,58489:33369,58490:33368,58491:33373,58492:33370,58493:33375,58494:33380,58496:33378,58497:33384,58498:33386,58499:33387,58500:33326,58501:33393,58502:33399,58503:33400,58504:33406,58505:33421,58506:33426,58507:33451,58508:33439,58509:33467,58510:33452,58511:33505,58512:33507,58513:33503,58514:33490,58515:33524,58516:33523,58517:33530,58518:33683,58519:33539,58520:33531,58521:33529,58522:33502,58523:33542,58524:33500,58525:33545,58526:33497,58527:33589,58528:33588,58529:33558,58530:33586,58531:33585,58532:33600,58533:33593,58534:33616,58535:33605,58536:33583,58537:33579,58538:33559,58539:33560,58540:33669,58541:33690,58542:33706,58543:33695,58544:33698,58545:33686,58546:33571,58547:33678,58548:33671,58549:33674,58550:33660,58551:33717,58552:33651,58553:33653,58554:33696,58555:33673,58556:33704,58557:33780,58558:33811,58559:33771,58560:33742,58561:33789,58562:33795,58563:33752,58564:33803,58565:33729,58566:33783,58567:33799,58568:33760,58569:33778,58570:33805,58571:33826,58572:33824,58573:33725,58574:33848,58575:34054,58576:33787,58577:33901,58578:33834,58579:33852,58580:34138,58581:33924,58582:33911,58583:33899,58584:33965,58585:33902,58586:33922,58587:33897,58588:33862,58589:33836,58590:33903,58591:33913,58592:33845,58593:33994,58594:33890,58595:33977,58596:33983,58597:33951,58598:34009,58599:33997,58600:33979,58601:34010,58602:34e3,58603:33985,58604:33990,58605:34006,58606:33953,58607:34081,58608:34047,58609:34036,58610:34071,58611:34072,58612:34092,58613:34079,58614:34069,58615:34068,58616:34044,58617:34112,58618:34147,58619:34136,58620:34120,58688:34113,58689:34306,58690:34123,58691:34133,58692:34176,58693:34212,58694:34184,58695:34193,58696:34186,58697:34216,58698:34157,58699:34196,58700:34203,58701:34282,58702:34183,58703:34204,58704:34167,58705:34174,58706:34192,58707:34249,58708:34234,58709:34255,58710:34233,58711:34256,58712:34261,58713:34269,58714:34277,58715:34268,58716:34297,58717:34314,58718:34323,58719:34315,58720:34302,58721:34298,58722:34310,58723:34338,58724:34330,58725:34352,58726:34367,58727:34381,58728:20053,58729:34388,58730:34399,58731:34407,58732:34417,58733:34451,58734:34467,58735:34473,58736:34474,58737:34443,58738:34444,58739:34486,58740:34479,58741:34500,58742:34502,58743:34480,58744:34505,58745:34851,58746:34475,58747:34516,58748:34526,58749:34537,58750:34540,58752:34527,58753:34523,58754:34543,58755:34578,58756:34566,58757:34568,58758:34560,58759:34563,58760:34555,58761:34577,58762:34569,58763:34573,58764:34553,58765:34570,58766:34612,58767:34623,58768:34615,58769:34619,58770:34597,58771:34601,58772:34586,58773:34656,58774:34655,58775:34680,58776:34636,58777:34638,58778:34676,58779:34647,58780:34664,58781:34670,58782:34649,58783:34643,58784:34659,58785:34666,58786:34821,58787:34722,58788:34719,58789:34690,58790:34735,58791:34763,58792:34749,58793:34752,58794:34768,58795:38614,58796:34731,58797:34756,58798:34739,58799:34759,58800:34758,58801:34747,58802:34799,58803:34802,58804:34784,58805:34831,58806:34829,58807:34814,58808:34806,58809:34807,58810:34830,58811:34770,58812:34833,58813:34838,58814:34837,58815:34850,58816:34849,58817:34865,58818:34870,58819:34873,58820:34855,58821:34875,58822:34884,58823:34882,58824:34898,58825:34905,58826:34910,58827:34914,58828:34923,58829:34945,58830:34942,58831:34974,58832:34933,58833:34941,58834:34997,58835:34930,58836:34946,58837:34967,58838:34962,58839:34990,58840:34969,58841:34978,58842:34957,58843:34980,58844:34992,58845:35007,58846:34993,58847:35011,58848:35012,58849:35028,58850:35032,58851:35033,58852:35037,58853:35065,58854:35074,58855:35068,58856:35060,58857:35048,58858:35058,58859:35076,58860:35084,58861:35082,58862:35091,58863:35139,58864:35102,58865:35109,58866:35114,58867:35115,58868:35137,58869:35140,58870:35131,58871:35126,58872:35128,58873:35148,58874:35101,58875:35168,58876:35166,58944:35174,58945:35172,58946:35181,58947:35178,58948:35183,58949:35188,58950:35191,58951:35198,58952:35203,58953:35208,58954:35210,58955:35219,58956:35224,58957:35233,58958:35241,58959:35238,58960:35244,58961:35247,58962:35250,58963:35258,58964:35261,58965:35263,58966:35264,58967:35290,58968:35292,58969:35293,58970:35303,58971:35316,58972:35320,58973:35331,58974:35350,58975:35344,58976:35340,58977:35355,58978:35357,58979:35365,58980:35382,58981:35393,58982:35419,58983:35410,58984:35398,58985:35400,58986:35452,58987:35437,58988:35436,58989:35426,58990:35461,58991:35458,58992:35460,58993:35496,58994:35489,58995:35473,58996:35493,58997:35494,58998:35482,58999:35491,59e3:35524,59001:35533,59002:35522,59003:35546,59004:35563,59005:35571,59006:35559,59008:35556,59009:35569,59010:35604,59011:35552,59012:35554,59013:35575,59014:35550,59015:35547,59016:35596,59017:35591,59018:35610,59019:35553,59020:35606,59021:35600,59022:35607,59023:35616,59024:35635,59025:38827,59026:35622,59027:35627,59028:35646,59029:35624,59030:35649,59031:35660,59032:35663,59033:35662,59034:35657,59035:35670,59036:35675,59037:35674,59038:35691,59039:35679,59040:35692,59041:35695,59042:35700,59043:35709,59044:35712,59045:35724,59046:35726,59047:35730,59048:35731,59049:35734,59050:35737,59051:35738,59052:35898,59053:35905,59054:35903,59055:35912,59056:35916,59057:35918,59058:35920,59059:35925,59060:35938,59061:35948,59062:35960,59063:35962,59064:35970,59065:35977,59066:35973,59067:35978,59068:35981,59069:35982,59070:35988,59071:35964,59072:35992,59073:25117,59074:36013,59075:36010,59076:36029,59077:36018,59078:36019,59079:36014,59080:36022,59081:36040,59082:36033,59083:36068,59084:36067,59085:36058,59086:36093,59087:36090,59088:36091,59089:36100,59090:36101,59091:36106,59092:36103,59093:36111,59094:36109,59095:36112,59096:40782,59097:36115,59098:36045,59099:36116,59100:36118,59101:36199,59102:36205,59103:36209,59104:36211,59105:36225,59106:36249,59107:36290,59108:36286,59109:36282,59110:36303,59111:36314,59112:36310,59113:36300,59114:36315,59115:36299,59116:36330,59117:36331,59118:36319,59119:36323,59120:36348,59121:36360,59122:36361,59123:36351,59124:36381,59125:36382,59126:36368,59127:36383,59128:36418,59129:36405,59130:36400,59131:36404,59132:36426,59200:36423,59201:36425,59202:36428,59203:36432,59204:36424,59205:36441,59206:36452,59207:36448,59208:36394,59209:36451,59210:36437,59211:36470,59212:36466,59213:36476,59214:36481,59215:36487,59216:36485,59217:36484,59218:36491,59219:36490,59220:36499,59221:36497,59222:36500,59223:36505,59224:36522,59225:36513,59226:36524,59227:36528,59228:36550,59229:36529,59230:36542,59231:36549,59232:36552,59233:36555,59234:36571,59235:36579,59236:36604,59237:36603,59238:36587,59239:36606,59240:36618,59241:36613,59242:36629,59243:36626,59244:36633,59245:36627,59246:36636,59247:36639,59248:36635,59249:36620,59250:36646,59251:36659,59252:36667,59253:36665,59254:36677,59255:36674,59256:36670,59257:36684,59258:36681,59259:36678,59260:36686,59261:36695,59262:36700,59264:36706,59265:36707,59266:36708,59267:36764,59268:36767,59269:36771,59270:36781,59271:36783,59272:36791,59273:36826,59274:36837,59275:36834,59276:36842,59277:36847,59278:36999,59279:36852,59280:36869,59281:36857,59282:36858,59283:36881,59284:36885,59285:36897,59286:36877,59287:36894,59288:36886,59289:36875,59290:36903,59291:36918,59292:36917,59293:36921,59294:36856,59295:36943,59296:36944,59297:36945,59298:36946,59299:36878,59300:36937,59301:36926,59302:36950,59303:36952,59304:36958,59305:36968,59306:36975,59307:36982,59308:38568,59309:36978,59310:36994,59311:36989,59312:36993,59313:36992,59314:37002,59315:37001,59316:37007,59317:37032,59318:37039,59319:37041,59320:37045,59321:37090,59322:37092,59323:25160,59324:37083,59325:37122,59326:37138,59327:37145,59328:37170,59329:37168,59330:37194,59331:37206,59332:37208,59333:37219,59334:37221,59335:37225,59336:37235,59337:37234,59338:37259,59339:37257,59340:37250,59341:37282,59342:37291,59343:37295,59344:37290,59345:37301,59346:37300,59347:37306,59348:37312,59349:37313,59350:37321,59351:37323,59352:37328,59353:37334,59354:37343,59355:37345,59356:37339,59357:37372,59358:37365,59359:37366,59360:37406,59361:37375,59362:37396,59363:37420,59364:37397,59365:37393,59366:37470,59367:37463,59368:37445,59369:37449,59370:37476,59371:37448,59372:37525,59373:37439,59374:37451,59375:37456,59376:37532,59377:37526,59378:37523,59379:37531,59380:37466,59381:37583,59382:37561,59383:37559,59384:37609,59385:37647,59386:37626,59387:37700,59388:37678,59456:37657,59457:37666,59458:37658,59459:37667,59460:37690,59461:37685,59462:37691,59463:37724,59464:37728,59465:37756,59466:37742,59467:37718,59468:37808,59469:37804,59470:37805,59471:37780,59472:37817,59473:37846,59474:37847,59475:37864,59476:37861,59477:37848,59478:37827,59479:37853,59480:37840,59481:37832,59482:37860,59483:37914,59484:37908,59485:37907,59486:37891,59487:37895,59488:37904,59489:37942,59490:37931,59491:37941,59492:37921,59493:37946,59494:37953,59495:37970,59496:37956,59497:37979,59498:37984,59499:37986,59500:37982,59501:37994,59502:37417,59503:38e3,59504:38005,59505:38007,59506:38013,59507:37978,59508:38012,59509:38014,59510:38017,59511:38015,59512:38274,59513:38279,59514:38282,59515:38292,59516:38294,59517:38296,59518:38297,59520:38304,59521:38312,59522:38311,59523:38317,59524:38332,59525:38331,59526:38329,59527:38334,59528:38346,59529:28662,59530:38339,59531:38349,59532:38348,59533:38357,59534:38356,59535:38358,59536:38364,59537:38369,59538:38373,59539:38370,59540:38433,59541:38440,59542:38446,59543:38447,59544:38466,59545:38476,59546:38479,59547:38475,59548:38519,59549:38492,59550:38494,59551:38493,59552:38495,59553:38502,59554:38514,59555:38508,59556:38541,59557:38552,59558:38549,59559:38551,59560:38570,59561:38567,59562:38577,59563:38578,59564:38576,59565:38580,59566:38582,59567:38584,59568:38585,59569:38606,59570:38603,59571:38601,59572:38605,59573:35149,59574:38620,59575:38669,59576:38613,59577:38649,59578:38660,59579:38662,59580:38664,59581:38675,59582:38670,59583:38673,59584:38671,59585:38678,59586:38681,59587:38692,59588:38698,59589:38704,59590:38713,59591:38717,59592:38718,59593:38724,59594:38726,59595:38728,59596:38722,59597:38729,59598:38748,59599:38752,59600:38756,59601:38758,59602:38760,59603:21202,59604:38763,59605:38769,59606:38777,59607:38789,59608:38780,59609:38785,59610:38778,59611:38790,59612:38795,59613:38799,59614:38800,59615:38812,59616:38824,59617:38822,59618:38819,59619:38835,59620:38836,59621:38851,59622:38854,59623:38856,59624:38859,59625:38876,59626:38893,59627:40783,59628:38898,59629:31455,59630:38902,59631:38901,59632:38927,59633:38924,59634:38968,59635:38948,59636:38945,59637:38967,59638:38973,59639:38982,59640:38991,59641:38987,59642:39019,59643:39023,59644:39024,59712:39025,59713:39028,59714:39027,59715:39082,59716:39087,59717:39089,59718:39094,59719:39108,59720:39107,59721:39110,59722:39145,59723:39147,59724:39171,59725:39177,59726:39186,59727:39188,59728:39192,59729:39201,59730:39197,59731:39198,59732:39204,59733:39200,59734:39212,59735:39214,59736:39229,59737:39230,59738:39234,59739:39241,59740:39237,59741:39248,59742:39243,59743:39249,59744:39250,59745:39244,59746:39253,59747:39319,59748:39320,59749:39333,59750:39341,59751:39342,59752:39356,59753:39391,59754:39387,59755:39389,59756:39384,59757:39377,59758:39405,59759:39406,59760:39409,59761:39410,59762:39419,59763:39416,59764:39425,59765:39439,59766:39429,59767:39394,59768:39449,59769:39467,59770:39479,59771:39493,59772:39490,59773:39488,59774:39491,59776:39486,59777:39509,59778:39501,59779:39515,59780:39511,59781:39519,59782:39522,59783:39525,59784:39524,59785:39529,59786:39531,59787:39530,59788:39597,59789:39600,59790:39612,59791:39616,59792:39631,59793:39633,59794:39635,59795:39636,59796:39646,59797:39647,59798:39650,59799:39651,59800:39654,59801:39663,59802:39659,59803:39662,59804:39668,59805:39665,59806:39671,59807:39675,59808:39686,59809:39704,59810:39706,59811:39711,59812:39714,59813:39715,59814:39717,59815:39719,59816:39720,59817:39721,59818:39722,59819:39726,59820:39727,59821:39730,59822:39748,59823:39747,59824:39759,59825:39757,59826:39758,59827:39761,59828:39768,59829:39796,59830:39827,59831:39811,59832:39825,59833:39830,59834:39831,59835:39839,59836:39840,59837:39848,59838:39860,59839:39872,59840:39882,59841:39865,59842:39878,59843:39887,59844:39889,59845:39890,59846:39907,59847:39906,59848:39908,59849:39892,59850:39905,59851:39994,59852:39922,59853:39921,59854:39920,59855:39957,59856:39956,59857:39945,59858:39955,59859:39948,59860:39942,59861:39944,59862:39954,59863:39946,59864:39940,59865:39982,59866:39963,59867:39973,59868:39972,59869:39969,59870:39984,59871:40007,59872:39986,59873:40006,59874:39998,59875:40026,59876:40032,59877:40039,59878:40054,59879:40056,59880:40167,59881:40172,59882:40176,59883:40201,59884:40200,59885:40171,59886:40195,59887:40198,59888:40234,59889:40230,59890:40367,59891:40227,59892:40223,59893:40260,59894:40213,59895:40210,59896:40257,59897:40255,59898:40254,59899:40262,59900:40264,59968:40285,59969:40286,59970:40292,59971:40273,59972:40272,59973:40281,59974:40306,59975:40329,59976:40327,59977:40363,59978:40303,59979:40314,59980:40346,59981:40356,59982:40361,59983:40370,59984:40388,59985:40385,59986:40379,59987:40376,59988:40378,59989:40390,59990:40399,59991:40386,59992:40409,59993:40403,59994:40440,59995:40422,59996:40429,59997:40431,59998:40445,59999:40474,6e4:40475,60001:40478,60002:40565,60003:40569,60004:40573,60005:40577,60006:40584,60007:40587,60008:40588,60009:40594,60010:40597,60011:40593,60012:40605,60013:40613,60014:40617,60015:40632,60016:40618,60017:40621,60018:38753,60019:40652,60020:40654,60021:40655,60022:40656,60023:40660,60024:40668,60025:40670,60026:40669,60027:40672,60028:40677,60029:40680,60030:40687,60032:40692,60033:40694,60034:40695,60035:40697,60036:40699,60037:40700,60038:40701,60039:40711,60040:40712,60041:30391,60042:40725,60043:40737,60044:40748,60045:40766,60046:40778,60047:40786,60048:40788,60049:40803,60050:40799,60051:40800,60052:40801,60053:40806,60054:40807,60055:40812,60056:40810,60057:40823,60058:40818,60059:40822,60060:40853,60061:40860,60062:40864,60063:22575,60064:27079,60065:36953,60066:29796,60067:20956,60068:29081}}),(function(e,t,n){"use strict";Object.defineProperty(t,"__esModule",{value:!0});var r=n(1),i=n(2);function a(e,t,n,r){var i;t.degree()<n.degree()&&(i=[n,t],t=i[0],n=i[1]);for(var a=t,o=n,s=e.zero,c=e.one;o.degree()>=r/2;){var l=a,u=s;if(a=o,s=c,a.isZero())return null;o=l;for(var d=e.zero,f=a.getCoefficient(a.degree()),p=e.inverse(f);o.degree()>=a.degree()&&!o.isZero();){var m=o.degree()-a.degree(),h=e.multiply(o.getCoefficient(o.degree()),p);d=d.addOrSubtract(e.buildMonomial(m,h)),o=o.addOrSubtract(a.multiplyByMonomial(m,h))}if(c=d.multiplyPoly(s).addOrSubtract(u),o.degree()>=a.degree())return null}var g=c.getCoefficient(0);if(g===0)return null;var _=e.inverse(g);return[c.multiply(_),o.multiply(_)]}function o(e,t){var n=t.degree();if(n===1)return[t.getCoefficient(1)];for(var r=Array(n),i=0,a=1;a<e.size&&i<n;a++)t.evaluateAt(a)===0&&(r[i]=e.inverse(a),i++);return i===n?r:null}function s(e,t,n){for(var i=n.length,a=Array(i),o=0;o<i;o++){for(var s=e.inverse(n[o]),c=1,l=0;l<i;l++)o!==l&&(c=e.multiply(c,r.addOrSubtractGF(1,e.multiply(n[l],s))));a[o]=e.multiply(t.evaluateAt(s),e.inverse(c)),e.generatorBase!==0&&(a[o]=e.multiply(a[o],s))}return a}function c(e,t){var n=new Uint8ClampedArray(e.length);n.set(e);for(var c=new r.default(285,256,0),l=new i.default(c,n),u=new Uint8ClampedArray(t),d=!1,f=0;f<t;f++){var p=l.evaluateAt(c.exp(f+c.generatorBase));u[u.length-1-f]=p,p!==0&&(d=!0)}if(!d)return n;var m=new i.default(c,u),h=a(c,c.buildMonomial(t,1),m,t);if(h===null)return null;var g=o(c,h[0]);if(g==null)return null;for(var _=s(c,h[1],g),v=0;v<g.length;v++){var y=n.length-1-c.log(g[v]);if(y<0)return null;n[y]=r.addOrSubtractGF(n[y],_[v])}return n}t.decode=c}),(function(e,t,n){"use strict";Object.defineProperty(t,"__esModule",{value:!0}),t.VERSIONS=[{infoBits:null,versionNumber:1,alignmentPatternCenters:[],errorCorrectionLevels:[{ecCodewordsPerBlock:7,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:19}]},{ecCodewordsPerBlock:10,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:16}]},{ecCodewordsPerBlock:13,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:13}]},{ecCodewordsPerBlock:17,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:9}]}]},{infoBits:null,versionNumber:2,alignmentPatternCenters:[6,18],errorCorrectionLevels:[{ecCodewordsPerBlock:10,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:34}]},{ecCodewordsPerBlock:16,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:28}]},{ecCodewordsPerBlock:22,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:22}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:16}]}]},{infoBits:null,versionNumber:3,alignmentPatternCenters:[6,22],errorCorrectionLevels:[{ecCodewordsPerBlock:15,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:55}]},{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:44}]},{ecCodewordsPerBlock:18,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:17}]},{ecCodewordsPerBlock:22,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:13}]}]},{infoBits:null,versionNumber:4,alignmentPatternCenters:[6,26],errorCorrectionLevels:[{ecCodewordsPerBlock:20,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:80}]},{ecCodewordsPerBlock:18,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:32}]},{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:24}]},{ecCodewordsPerBlock:16,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:9}]}]},{infoBits:null,versionNumber:5,alignmentPatternCenters:[6,30],errorCorrectionLevels:[{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:108}]},{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:43}]},{ecCodewordsPerBlock:18,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:15},{numBlocks:2,dataCodewordsPerBlock:16}]},{ecCodewordsPerBlock:22,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:11},{numBlocks:2,dataCodewordsPerBlock:12}]}]},{infoBits:null,versionNumber:6,alignmentPatternCenters:[6,34],errorCorrectionLevels:[{ecCodewordsPerBlock:18,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:68}]},{ecCodewordsPerBlock:16,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:27}]},{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:19}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:15}]}]},{infoBits:31892,versionNumber:7,alignmentPatternCenters:[6,22,38],errorCorrectionLevels:[{ecCodewordsPerBlock:20,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:78}]},{ecCodewordsPerBlock:18,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:31}]},{ecCodewordsPerBlock:18,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:14},{numBlocks:4,dataCodewordsPerBlock:15}]},{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:13},{numBlocks:1,dataCodewordsPerBlock:14}]}]},{infoBits:34236,versionNumber:8,alignmentPatternCenters:[6,24,42],errorCorrectionLevels:[{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:97}]},{ecCodewordsPerBlock:22,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:38},{numBlocks:2,dataCodewordsPerBlock:39}]},{ecCodewordsPerBlock:22,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:18},{numBlocks:2,dataCodewordsPerBlock:19}]},{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:14},{numBlocks:2,dataCodewordsPerBlock:15}]}]},{infoBits:39577,versionNumber:9,alignmentPatternCenters:[6,26,46],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:116}]},{ecCodewordsPerBlock:22,ecBlocks:[{numBlocks:3,dataCodewordsPerBlock:36},{numBlocks:2,dataCodewordsPerBlock:37}]},{ecCodewordsPerBlock:20,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:16},{numBlocks:4,dataCodewordsPerBlock:17}]},{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:12},{numBlocks:4,dataCodewordsPerBlock:13}]}]},{infoBits:42195,versionNumber:10,alignmentPatternCenters:[6,28,50],errorCorrectionLevels:[{ecCodewordsPerBlock:18,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:68},{numBlocks:2,dataCodewordsPerBlock:69}]},{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:43},{numBlocks:1,dataCodewordsPerBlock:44}]},{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:6,dataCodewordsPerBlock:19},{numBlocks:2,dataCodewordsPerBlock:20}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:6,dataCodewordsPerBlock:15},{numBlocks:2,dataCodewordsPerBlock:16}]}]},{infoBits:48118,versionNumber:11,alignmentPatternCenters:[6,30,54],errorCorrectionLevels:[{ecCodewordsPerBlock:20,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:81}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:50},{numBlocks:4,dataCodewordsPerBlock:51}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:22},{numBlocks:4,dataCodewordsPerBlock:23}]},{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:3,dataCodewordsPerBlock:12},{numBlocks:8,dataCodewordsPerBlock:13}]}]},{infoBits:51042,versionNumber:12,alignmentPatternCenters:[6,32,58],errorCorrectionLevels:[{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:92},{numBlocks:2,dataCodewordsPerBlock:93}]},{ecCodewordsPerBlock:22,ecBlocks:[{numBlocks:6,dataCodewordsPerBlock:36},{numBlocks:2,dataCodewordsPerBlock:37}]},{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:20},{numBlocks:6,dataCodewordsPerBlock:21}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:7,dataCodewordsPerBlock:14},{numBlocks:4,dataCodewordsPerBlock:15}]}]},{infoBits:55367,versionNumber:13,alignmentPatternCenters:[6,34,62],errorCorrectionLevels:[{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:107}]},{ecCodewordsPerBlock:22,ecBlocks:[{numBlocks:8,dataCodewordsPerBlock:37},{numBlocks:1,dataCodewordsPerBlock:38}]},{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:8,dataCodewordsPerBlock:20},{numBlocks:4,dataCodewordsPerBlock:21}]},{ecCodewordsPerBlock:22,ecBlocks:[{numBlocks:12,dataCodewordsPerBlock:11},{numBlocks:4,dataCodewordsPerBlock:12}]}]},{infoBits:58893,versionNumber:14,alignmentPatternCenters:[6,26,46,66],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:3,dataCodewordsPerBlock:115},{numBlocks:1,dataCodewordsPerBlock:116}]},{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:40},{numBlocks:5,dataCodewordsPerBlock:41}]},{ecCodewordsPerBlock:20,ecBlocks:[{numBlocks:11,dataCodewordsPerBlock:16},{numBlocks:5,dataCodewordsPerBlock:17}]},{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:11,dataCodewordsPerBlock:12},{numBlocks:5,dataCodewordsPerBlock:13}]}]},{infoBits:63784,versionNumber:15,alignmentPatternCenters:[6,26,48,70],errorCorrectionLevels:[{ecCodewordsPerBlock:22,ecBlocks:[{numBlocks:5,dataCodewordsPerBlock:87},{numBlocks:1,dataCodewordsPerBlock:88}]},{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:5,dataCodewordsPerBlock:41},{numBlocks:5,dataCodewordsPerBlock:42}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:5,dataCodewordsPerBlock:24},{numBlocks:7,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:11,dataCodewordsPerBlock:12},{numBlocks:7,dataCodewordsPerBlock:13}]}]},{infoBits:68472,versionNumber:16,alignmentPatternCenters:[6,26,50,74],errorCorrectionLevels:[{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:5,dataCodewordsPerBlock:98},{numBlocks:1,dataCodewordsPerBlock:99}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:7,dataCodewordsPerBlock:45},{numBlocks:3,dataCodewordsPerBlock:46}]},{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:15,dataCodewordsPerBlock:19},{numBlocks:2,dataCodewordsPerBlock:20}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:3,dataCodewordsPerBlock:15},{numBlocks:13,dataCodewordsPerBlock:16}]}]},{infoBits:70749,versionNumber:17,alignmentPatternCenters:[6,30,54,78],errorCorrectionLevels:[{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:107},{numBlocks:5,dataCodewordsPerBlock:108}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:10,dataCodewordsPerBlock:46},{numBlocks:1,dataCodewordsPerBlock:47}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:22},{numBlocks:15,dataCodewordsPerBlock:23}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:14},{numBlocks:17,dataCodewordsPerBlock:15}]}]},{infoBits:76311,versionNumber:18,alignmentPatternCenters:[6,30,56,82],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:5,dataCodewordsPerBlock:120},{numBlocks:1,dataCodewordsPerBlock:121}]},{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:9,dataCodewordsPerBlock:43},{numBlocks:4,dataCodewordsPerBlock:44}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:17,dataCodewordsPerBlock:22},{numBlocks:1,dataCodewordsPerBlock:23}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:14},{numBlocks:19,dataCodewordsPerBlock:15}]}]},{infoBits:79154,versionNumber:19,alignmentPatternCenters:[6,30,58,86],errorCorrectionLevels:[{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:3,dataCodewordsPerBlock:113},{numBlocks:4,dataCodewordsPerBlock:114}]},{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:3,dataCodewordsPerBlock:44},{numBlocks:11,dataCodewordsPerBlock:45}]},{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:17,dataCodewordsPerBlock:21},{numBlocks:4,dataCodewordsPerBlock:22}]},{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:9,dataCodewordsPerBlock:13},{numBlocks:16,dataCodewordsPerBlock:14}]}]},{infoBits:84390,versionNumber:20,alignmentPatternCenters:[6,34,62,90],errorCorrectionLevels:[{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:3,dataCodewordsPerBlock:107},{numBlocks:5,dataCodewordsPerBlock:108}]},{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:3,dataCodewordsPerBlock:41},{numBlocks:13,dataCodewordsPerBlock:42}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:15,dataCodewordsPerBlock:24},{numBlocks:5,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:15,dataCodewordsPerBlock:15},{numBlocks:10,dataCodewordsPerBlock:16}]}]},{infoBits:87683,versionNumber:21,alignmentPatternCenters:[6,28,50,72,94],errorCorrectionLevels:[{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:116},{numBlocks:4,dataCodewordsPerBlock:117}]},{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:17,dataCodewordsPerBlock:42}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:17,dataCodewordsPerBlock:22},{numBlocks:6,dataCodewordsPerBlock:23}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:19,dataCodewordsPerBlock:16},{numBlocks:6,dataCodewordsPerBlock:17}]}]},{infoBits:92361,versionNumber:22,alignmentPatternCenters:[6,26,50,74,98],errorCorrectionLevels:[{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:111},{numBlocks:7,dataCodewordsPerBlock:112}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:17,dataCodewordsPerBlock:46}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:7,dataCodewordsPerBlock:24},{numBlocks:16,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:34,dataCodewordsPerBlock:13}]}]},{infoBits:96236,versionNumber:23,alignmentPatternCenters:[6,30,54,74,102],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:121},{numBlocks:5,dataCodewordsPerBlock:122}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:47},{numBlocks:14,dataCodewordsPerBlock:48}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:11,dataCodewordsPerBlock:24},{numBlocks:14,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:16,dataCodewordsPerBlock:15},{numBlocks:14,dataCodewordsPerBlock:16}]}]},{infoBits:102084,versionNumber:24,alignmentPatternCenters:[6,28,54,80,106],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:6,dataCodewordsPerBlock:117},{numBlocks:4,dataCodewordsPerBlock:118}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:6,dataCodewordsPerBlock:45},{numBlocks:14,dataCodewordsPerBlock:46}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:11,dataCodewordsPerBlock:24},{numBlocks:16,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:30,dataCodewordsPerBlock:16},{numBlocks:2,dataCodewordsPerBlock:17}]}]},{infoBits:102881,versionNumber:25,alignmentPatternCenters:[6,32,58,84,110],errorCorrectionLevels:[{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:8,dataCodewordsPerBlock:106},{numBlocks:4,dataCodewordsPerBlock:107}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:8,dataCodewordsPerBlock:47},{numBlocks:13,dataCodewordsPerBlock:48}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:7,dataCodewordsPerBlock:24},{numBlocks:22,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:22,dataCodewordsPerBlock:15},{numBlocks:13,dataCodewordsPerBlock:16}]}]},{infoBits:110507,versionNumber:26,alignmentPatternCenters:[6,30,58,86,114],errorCorrectionLevels:[{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:10,dataCodewordsPerBlock:114},{numBlocks:2,dataCodewordsPerBlock:115}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:19,dataCodewordsPerBlock:46},{numBlocks:4,dataCodewordsPerBlock:47}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:28,dataCodewordsPerBlock:22},{numBlocks:6,dataCodewordsPerBlock:23}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:33,dataCodewordsPerBlock:16},{numBlocks:4,dataCodewordsPerBlock:17}]}]},{infoBits:110734,versionNumber:27,alignmentPatternCenters:[6,34,62,90,118],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:8,dataCodewordsPerBlock:122},{numBlocks:4,dataCodewordsPerBlock:123}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:22,dataCodewordsPerBlock:45},{numBlocks:3,dataCodewordsPerBlock:46}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:8,dataCodewordsPerBlock:23},{numBlocks:26,dataCodewordsPerBlock:24}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:12,dataCodewordsPerBlock:15},{numBlocks:28,dataCodewordsPerBlock:16}]}]},{infoBits:117786,versionNumber:28,alignmentPatternCenters:[6,26,50,74,98,122],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:3,dataCodewordsPerBlock:117},{numBlocks:10,dataCodewordsPerBlock:118}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:3,dataCodewordsPerBlock:45},{numBlocks:23,dataCodewordsPerBlock:46}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:24},{numBlocks:31,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:11,dataCodewordsPerBlock:15},{numBlocks:31,dataCodewordsPerBlock:16}]}]},{infoBits:119615,versionNumber:29,alignmentPatternCenters:[6,30,54,78,102,126],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:7,dataCodewordsPerBlock:116},{numBlocks:7,dataCodewordsPerBlock:117}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:21,dataCodewordsPerBlock:45},{numBlocks:7,dataCodewordsPerBlock:46}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:23},{numBlocks:37,dataCodewordsPerBlock:24}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:19,dataCodewordsPerBlock:15},{numBlocks:26,dataCodewordsPerBlock:16}]}]},{infoBits:126325,versionNumber:30,alignmentPatternCenters:[6,26,52,78,104,130],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:5,dataCodewordsPerBlock:115},{numBlocks:10,dataCodewordsPerBlock:116}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:19,dataCodewordsPerBlock:47},{numBlocks:10,dataCodewordsPerBlock:48}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:15,dataCodewordsPerBlock:24},{numBlocks:25,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:23,dataCodewordsPerBlock:15},{numBlocks:25,dataCodewordsPerBlock:16}]}]},{infoBits:127568,versionNumber:31,alignmentPatternCenters:[6,30,56,82,108,134],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:13,dataCodewordsPerBlock:115},{numBlocks:3,dataCodewordsPerBlock:116}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:46},{numBlocks:29,dataCodewordsPerBlock:47}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:42,dataCodewordsPerBlock:24},{numBlocks:1,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:23,dataCodewordsPerBlock:15},{numBlocks:28,dataCodewordsPerBlock:16}]}]},{infoBits:133589,versionNumber:32,alignmentPatternCenters:[6,34,60,86,112,138],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:17,dataCodewordsPerBlock:115}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:10,dataCodewordsPerBlock:46},{numBlocks:23,dataCodewordsPerBlock:47}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:10,dataCodewordsPerBlock:24},{numBlocks:35,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:19,dataCodewordsPerBlock:15},{numBlocks:35,dataCodewordsPerBlock:16}]}]},{infoBits:136944,versionNumber:33,alignmentPatternCenters:[6,30,58,86,114,142],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:17,dataCodewordsPerBlock:115},{numBlocks:1,dataCodewordsPerBlock:116}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:14,dataCodewordsPerBlock:46},{numBlocks:21,dataCodewordsPerBlock:47}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:29,dataCodewordsPerBlock:24},{numBlocks:19,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:11,dataCodewordsPerBlock:15},{numBlocks:46,dataCodewordsPerBlock:16}]}]},{infoBits:141498,versionNumber:34,alignmentPatternCenters:[6,34,62,90,118,146],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:13,dataCodewordsPerBlock:115},{numBlocks:6,dataCodewordsPerBlock:116}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:14,dataCodewordsPerBlock:46},{numBlocks:23,dataCodewordsPerBlock:47}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:44,dataCodewordsPerBlock:24},{numBlocks:7,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:59,dataCodewordsPerBlock:16},{numBlocks:1,dataCodewordsPerBlock:17}]}]},{infoBits:145311,versionNumber:35,alignmentPatternCenters:[6,30,54,78,102,126,150],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:12,dataCodewordsPerBlock:121},{numBlocks:7,dataCodewordsPerBlock:122}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:12,dataCodewordsPerBlock:47},{numBlocks:26,dataCodewordsPerBlock:48}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:39,dataCodewordsPerBlock:24},{numBlocks:14,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:22,dataCodewordsPerBlock:15},{numBlocks:41,dataCodewordsPerBlock:16}]}]},{infoBits:150283,versionNumber:36,alignmentPatternCenters:[6,24,50,76,102,128,154],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:6,dataCodewordsPerBlock:121},{numBlocks:14,dataCodewordsPerBlock:122}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:6,dataCodewordsPerBlock:47},{numBlocks:34,dataCodewordsPerBlock:48}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:46,dataCodewordsPerBlock:24},{numBlocks:10,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:15},{numBlocks:64,dataCodewordsPerBlock:16}]}]},{infoBits:152622,versionNumber:37,alignmentPatternCenters:[6,28,54,80,106,132,158],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:17,dataCodewordsPerBlock:122},{numBlocks:4,dataCodewordsPerBlock:123}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:29,dataCodewordsPerBlock:46},{numBlocks:14,dataCodewordsPerBlock:47}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:49,dataCodewordsPerBlock:24},{numBlocks:10,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:24,dataCodewordsPerBlock:15},{numBlocks:46,dataCodewordsPerBlock:16}]}]},{infoBits:158308,versionNumber:38,alignmentPatternCenters:[6,32,58,84,110,136,162],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:122},{numBlocks:18,dataCodewordsPerBlock:123}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:13,dataCodewordsPerBlock:46},{numBlocks:32,dataCodewordsPerBlock:47}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:48,dataCodewordsPerBlock:24},{numBlocks:14,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:42,dataCodewordsPerBlock:15},{numBlocks:32,dataCodewordsPerBlock:16}]}]},{infoBits:161089,versionNumber:39,alignmentPatternCenters:[6,26,54,82,110,138,166],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:20,dataCodewordsPerBlock:117},{numBlocks:4,dataCodewordsPerBlock:118}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:40,dataCodewordsPerBlock:47},{numBlocks:7,dataCodewordsPerBlock:48}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:43,dataCodewordsPerBlock:24},{numBlocks:22,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:10,dataCodewordsPerBlock:15},{numBlocks:67,dataCodewordsPerBlock:16}]}]},{infoBits:167017,versionNumber:40,alignmentPatternCenters:[6,30,58,86,114,142,170],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:19,dataCodewordsPerBlock:118},{numBlocks:6,dataCodewordsPerBlock:119}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:18,dataCodewordsPerBlock:47},{numBlocks:31,dataCodewordsPerBlock:48}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:34,dataCodewordsPerBlock:24},{numBlocks:34,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:20,dataCodewordsPerBlock:15},{numBlocks:61,dataCodewordsPerBlock:16}]}]}]}),(function(e,t,n){"use strict";Object.defineProperty(t,"__esModule",{value:!0});var r=n(0);function i(e,t,n,r){var i=e.x-t.x+n.x-r.x,a=e.y-t.y+n.y-r.y;if(i===0&&a===0)return{a11:t.x-e.x,a12:t.y-e.y,a13:0,a21:n.x-t.x,a22:n.y-t.y,a23:0,a31:e.x,a32:e.y,a33:1};var o=t.x-n.x,s=r.x-n.x,c=t.y-n.y,l=r.y-n.y,u=o*l-s*c,d=(i*l-s*a)/u,f=(o*a-i*c)/u;return{a11:t.x-e.x+d*t.x,a12:t.y-e.y+d*t.y,a13:d,a21:r.x-e.x+f*r.x,a22:r.y-e.y+f*r.y,a23:f,a31:e.x,a32:e.y,a33:1}}function a(e,t,n,r){var a=i(e,t,n,r);return{a11:a.a22*a.a33-a.a23*a.a32,a12:a.a13*a.a32-a.a12*a.a33,a13:a.a12*a.a23-a.a13*a.a22,a21:a.a23*a.a31-a.a21*a.a33,a22:a.a11*a.a33-a.a13*a.a31,a23:a.a13*a.a21-a.a11*a.a23,a31:a.a21*a.a32-a.a22*a.a31,a32:a.a12*a.a31-a.a11*a.a32,a33:a.a11*a.a22-a.a12*a.a21}}function o(e,t){return{a11:e.a11*t.a11+e.a21*t.a12+e.a31*t.a13,a12:e.a12*t.a11+e.a22*t.a12+e.a32*t.a13,a13:e.a13*t.a11+e.a23*t.a12+e.a33*t.a13,a21:e.a11*t.a21+e.a21*t.a22+e.a31*t.a23,a22:e.a12*t.a21+e.a22*t.a22+e.a32*t.a23,a23:e.a13*t.a21+e.a23*t.a22+e.a33*t.a23,a31:e.a11*t.a31+e.a21*t.a32+e.a31*t.a33,a32:e.a12*t.a31+e.a22*t.a32+e.a32*t.a33,a33:e.a13*t.a31+e.a23*t.a32+e.a33*t.a33}}function s(e,t){for(var n=a({x:3.5,y:3.5},{x:t.dimension-3.5,y:3.5},{x:t.dimension-6.5,y:t.dimension-6.5},{x:3.5,y:t.dimension-3.5}),s=o(i(t.topLeft,t.topRight,t.alignmentPattern,t.bottomLeft),n),c=r.BitMatrix.createEmpty(t.dimension,t.dimension),l=function(e,t){var n=s.a13*e+s.a23*t+s.a33;return{x:(s.a11*e+s.a21*t+s.a31)/n,y:(s.a12*e+s.a22*t+s.a32)/n}},u=0;u<t.dimension;u++)for(var d=0;d<t.dimension;d++){var f=l(d+.5,u+.5);c.set(d,u,e.get(Math.floor(f.x),Math.floor(f.y)))}return{matrix:c,mappingFunction:l}}t.extract=s}),(function(e,t,n){"use strict";Object.defineProperty(t,"__esModule",{value:!0});var r=4,i=.5,a=1.5,o=function(e,t){return Math.sqrt(Math.pow(t.x-e.x,2)+Math.pow(t.y-e.y,2))};function s(e){return e.reduce(function(e,t){return e+t})}function c(e,t,n){var r,i,a,s,c=o(e,t),l=o(t,n),u=o(e,n),d,f,p;return l>=c&&l>=u?(r=[t,e,n],d=r[0],f=r[1],p=r[2]):u>=l&&u>=c?(i=[e,t,n],d=i[0],f=i[1],p=i[2]):(a=[e,n,t],d=a[0],f=a[1],p=a[2]),(p.x-f.x)*(d.y-f.y)-(p.y-f.y)*(d.x-f.x)<0&&(s=[p,d],d=s[0],p=s[1]),{bottomLeft:d,topLeft:f,topRight:p}}function l(e,t,n,r){var i=(s(d(e,n,r,5))/7+s(d(e,t,r,5))/7+s(d(n,e,r,5))/7+s(d(t,e,r,5))/7)/4;if(i<1)throw Error(`Invalid module size`);var a=Math.round(o(e,t)/i),c=Math.round(o(e,n)/i),l=Math.floor((a+c)/2)+7;switch(l%4){case 0:l++;break;case 2:l--}return{dimension:l,moduleSize:i}}function u(e,t,n,r){var i=[{x:Math.floor(e.x),y:Math.floor(e.y)}],a=Math.abs(t.y-e.y)>Math.abs(t.x-e.x),s,c,l,u;a?(s=Math.floor(e.y),c=Math.floor(e.x),l=Math.floor(t.y),u=Math.floor(t.x)):(s=Math.floor(e.x),c=Math.floor(e.y),l=Math.floor(t.x),u=Math.floor(t.y));for(var d=Math.abs(l-s),f=Math.abs(u-c),p=Math.floor(-d/2),m=s<l?1:-1,h=c<u?1:-1,g=!0,_=s,v=c;_!==l+m;_+=m){var y=a?v:_,b=a?_:v;if(n.get(y,b)!==g&&(g=!g,i.push({x:y,y:b}),i.length===r+1))break;if(p+=f,p>0){if(v===u)break;v+=h,p-=d}}for(var x=[],S=0;S<r;S++)i[S]&&i[S+1]?x.push(o(i[S],i[S+1])):x.push(0);return x}function d(e,t,n,r){var i,a=t.y-e.y,o=t.x-e.x,s=u(e,t,n,Math.ceil(r/2)),c=u(e,{x:e.x-o,y:e.y-a},n,Math.ceil(r/2)),l=s.shift()+c.shift()-1;return(i=c.concat(l)).concat.apply(i,s)}function f(e,t){var n=s(e)/s(t),r=0;return t.forEach(function(t,i){r+=Math.pow(e[i]-t*n,2)}),{averageSize:n,error:r}}function p(e,t,n){try{var r=d(e,{x:-1,y:e.y},n,t.length),i=d(e,{x:e.x,y:-1},n,t.length),a=d(e,{x:Math.max(0,e.x-e.y)-1,y:Math.max(0,e.y-e.x)-1},n,t.length),o=d(e,{x:Math.min(n.width,e.x+e.y)+1,y:Math.min(n.height,e.y+e.x)+1},n,t.length),s=f(r,t),c=f(i,t),l=f(a,t),u=f(o,t),p=Math.sqrt(s.error*s.error+c.error*c.error+l.error*l.error+u.error*u.error),m=(s.averageSize+c.averageSize+l.averageSize+u.averageSize)/4;return p+(Math.pow(s.averageSize-m,2)+Math.pow(c.averageSize-m,2)+Math.pow(l.averageSize-m,2)+Math.pow(u.averageSize-m,2))/m}catch(e){return 1/0}}function m(e,t){for(var n=Math.round(t.x);e.get(n,Math.round(t.y));)n--;for(var r=Math.round(t.x);e.get(r,Math.round(t.y));)r++;for(var i=(n+r)/2,a=Math.round(t.y);e.get(Math.round(i),a);)a--;for(var o=Math.round(t.y);e.get(Math.round(i),o);)o++;return{x:i,y:(a+o)/2}}function h(e){for(var t=[],n=[],o=[],l=[],u=function(r){for(var c=0,u=!1,d=[0,0,0,0,0],f=function(t){var o=e.get(t,r);if(o===u)c++;else{d=[d[1],d[2],d[3],d[4],c],c=1,u=o;var f=s(d)/7,p=Math.abs(d[0]-f)<f&&Math.abs(d[1]-f)<f&&Math.abs(d[2]-3*f)<3*f&&Math.abs(d[3]-f)<f&&Math.abs(d[4]-f)<f&&!o,m=s(d.slice(-3))/3,h=Math.abs(d[2]-m)<m&&Math.abs(d[3]-m)<m&&Math.abs(d[4]-m)<m&&o;if(p){var g=t-d[3]-d[4],_=g-d[2],v={startX:_,endX:g,y:r},y=n.filter(function(e){return _>=e.bottom.startX&&_<=e.bottom.endX||g>=e.bottom.startX&&_<=e.bottom.endX||_<=e.bottom.startX&&g>=e.bottom.endX&&d[2]/(e.bottom.endX-e.bottom.startX)<a&&d[2]/(e.bottom.endX-e.bottom.startX)>i});y.length>0?y[0].bottom=v:n.push({top:v,bottom:v})}if(h){var b=t-d[4],x=b-d[3],v={startX:x,y:r,endX:b},y=l.filter(function(e){return x>=e.bottom.startX&&x<=e.bottom.endX||b>=e.bottom.startX&&x<=e.bottom.endX||x<=e.bottom.startX&&b>=e.bottom.endX&&d[2]/(e.bottom.endX-e.bottom.startX)<a&&d[2]/(e.bottom.endX-e.bottom.startX)>i});y.length>0?y[0].bottom=v:l.push({top:v,bottom:v})}}},p=-1;p<=e.width;p++)f(p);t.push.apply(t,n.filter(function(e){return e.bottom.y!==r&&e.bottom.y-e.top.y>=2})),n=n.filter(function(e){return e.bottom.y===r}),o.push.apply(o,l.filter(function(e){return e.bottom.y!==r})),l=l.filter(function(e){return e.bottom.y===r})},d=0;d<=e.height;d++)u(d);t.push.apply(t,n.filter(function(e){return e.bottom.y-e.top.y>=2})),o.push.apply(o,l);var f=t.filter(function(e){return e.bottom.y-e.top.y>=2}).map(function(t){var n=(t.top.startX+t.top.endX+t.bottom.startX+t.bottom.endX)/4,r=(t.top.y+t.bottom.y+1)/2;if(e.get(Math.round(n),Math.round(r))){var i=[t.top.endX-t.top.startX,t.bottom.endX-t.bottom.startX,t.bottom.y-t.top.y+1],a=s(i)/i.length;return{score:p({x:Math.round(n),y:Math.round(r)},[1,1,3,1,1],e),x:n,y:r,size:a}}}).filter(function(e){return!!e}).sort(function(e,t){return e.score-t.score}).map(function(e,t,n){if(t>r)return null;var i=n.filter(function(e,n){return t!==n}).map(function(t){return{x:t.x,y:t.y,score:t.score+Math.pow(t.size-e.size,2)/e.size,size:t.size}}).sort(function(e,t){return e.score-t.score});if(i.length<2)return null;var a=e.score+i[0].score+i[1].score;return{points:[e].concat(i.slice(0,2)),score:a}}).filter(function(e){return!!e}).sort(function(e,t){return e.score-t.score});if(f.length===0)return null;var h=c(f[0].points[0],f[0].points[1],f[0].points[2]),_=h.topRight,v=h.topLeft,y=h.bottomLeft,b=g(e,o,_,v,y),x=[];b&&x.push({alignmentPattern:{x:b.alignmentPattern.x,y:b.alignmentPattern.y},bottomLeft:{x:y.x,y:y.y},dimension:b.dimension,topLeft:{x:v.x,y:v.y},topRight:{x:_.x,y:_.y}});var S=m(e,_),C=m(e,v),w=m(e,y),T=g(e,o,S,C,w);return T&&x.push({alignmentPattern:{x:T.alignmentPattern.x,y:T.alignmentPattern.y},bottomLeft:{x:w.x,y:w.y},topLeft:{x:C.x,y:C.y},topRight:{x:S.x,y:S.y},dimension:T.dimension}),x.length===0?null:x}t.locate=h;function g(e,t,n,r,i){var a,c,u;try{a=l(r,n,i,e),c=a.dimension,u=a.moduleSize}catch(e){return null}var d={x:n.x-r.x+i.x,y:n.y-r.y+i.y},f=(o(r,i)+o(r,n))/2/u,m=1-3/f,h={x:r.x+m*(d.x-r.x),y:r.y+m*(d.y-r.y)},g=t.map(function(t){var n=(t.top.startX+t.top.endX+t.bottom.startX+t.bottom.endX)/4,r=(t.top.y+t.bottom.y+1)/2;if(e.get(Math.floor(n),Math.floor(r))){var i=[t.top.endX-t.top.startX,t.bottom.endX-t.bottom.startX,t.bottom.y-t.top.y+1];return s(i)/i.length,{x:n,y:r,score:p({x:Math.floor(n),y:Math.floor(r)},[1,1,1],e)+o({x:n,y:r},h)}}}).filter(function(e){return!!e}).sort(function(e,t){return e.score-t.score});return{alignmentPattern:f>=15&&g.length?g[0]:h,dimension:c}}})]).default});


"use strict";
if("scrollRestoration" in history)history.scrollRestoration="manual";
const $=id=>document.getElementById(id);
const DAY=864e5, now=()=>Date.now();
const fmtD=t=>"\u2066"+new Date(t).toLocaleDateString("fr-FR",{day:"2-digit",month:"2-digit",year:"numeric"})+"\u2069";
const fmtT=t=>"\u2066"+new Date(t).toLocaleTimeString("fr-FR",{hour:"2-digit",minute:"2-digit"})+"\u2069";
const daysLeft=m=>Math.ceil((m.expiry-now())/DAY);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const initials=n=>n.trim().split(/\s+/)[0][0];
const vibrate=p=>{try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}};
const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ================= weekly programs (one per member) ================= */
const DAYS=[
  {id:"mon",en:"Monday",short:"Mon",ar:"الاثنين"},
  {id:"tue",en:"Tuesday",short:"Tue",ar:"الثلاثاء"},
  {id:"wed",en:"Wednesday",short:"Wed",ar:"الأربعاء"},
  {id:"thu",en:"Thursday",short:"Thu",ar:"الخميس"},
  {id:"fri",en:"Friday",short:"Fri",ar:"الجمعة"},
  {id:"sat",en:"Saturday",short:"Sat",ar:"السبت"},
  {id:"sun",en:"Sunday",short:"Sun",ar:"الأحد"}
];
const dayOf=id=>DAYS.find(d=>d.id===id)||DAYS[0];
const todayId=()=>DAYS[(new Date().getDay()+6)%7].id;
/* Marking an exercise done: today always; yesterday only until 04:00
   (grace for members who get home late); tomorrow and later never —
   adding an exercise to a future day stays allowed, marking it does not. */
const MARK_DEADLINE_HOUR=4;
function markState(dayId,at){
  const nowD=at||new Date();
  const todayIdx=(nowD.getDay()+6)%7;
  const idx=DAYS.findIndex(d=>d.id===dayId);
  const diff=((idx-todayIdx)%7+7)%7; /* 0 today · 1 tomorrow · 6 yesterday */
  if(diff===0)return{allowed:true,kind:"today"};
  if(diff===6)return nowD.getHours()<MARK_DEADLINE_HOUR
    ?{allowed:true,kind:"grace"}
    :{allowed:false,kind:"past"};
  return{allowed:false,kind:"future"};
}
function markLockMsg(dayId){
  const ms=markState(dayId),ar=dayOf(dayId).ar;
  if(ms.kind==="past")return "سالا وقت التعليم على تمارين "+ar+" مع 4:00 ديال الصباح — ما يمكنش تعلّم على نهار فات.";
  if(ms.kind==="future")return "ما يمكنش تعلّم على تمارين "+ar+" من دابا — تقدر تزيد تمرين، والتعليم كيفتح ملي يوصل نهارها.";
  return "";
}
const EX=(name,sets,reps,kg)=>({name,sets,reps,kg:kg||0,done:false});
const emptyWeek=()=>Object.fromEntries(DAYS.map(d=>[d.id,[]]));
const WEEK_TEMPLATES={
  "مبتدئين — 3 أيام":()=>{const w=emptyWeek();
    w.mon=[EX("Squat",3,10,40),EX("Bench Press",3,10,40),EX("Lat Pulldown",3,12,35),EX("Plank",3,40)];
    w.wed=[EX("Leg Press",3,12,80),EX("Shoulder Press",3,10,20),EX("Seated Row",3,12,40),EX("Biceps Curl",2,12,10)];
    w.fri=[EX("Deadlift",3,8,60),EX("Incline Dumbbell",3,10,16),EX("Lat Pulldown",3,12,40),EX("Crunch",3,15)];
    return w},
  "Push / Pull / Legs":()=>{const w=emptyWeek();
    w.mon=[EX("Bench Press",4,8,80),EX("Incline Dumbbell",4,10,28),EX("Shoulder Press",3,10,24),EX("Triceps Pushdown",3,12,30)];
    w.tue=[EX("Deadlift",4,6,120),EX("Pull-Up",4,8),EX("Barbell Row",4,10,60),EX("Biceps Curl",3,12,14)];
    w.wed=[EX("Squat",4,8,90),EX("Leg Press",4,12,160),EX("Romanian Deadlift",3,10,70),EX("Calf Raise",4,15,60)];
    w.fri=[EX("Incline Bench Press",4,8,65),EX("Lateral Raise",4,14,10),EX("Dips",3,12),EX("Triceps Pushdown",3,12,32.5)];
    w.sat=[EX("Lat Pulldown",4,10,65),EX("Seated Row",4,12,60),EX("Face Pull",3,15,25),EX("Hammer Curl",3,12,16)];
    return w},
  "حديد — 5 أيام":()=>{const w=emptyWeek();
    w.mon=[EX("Bench Press",4,8,75),EX("Incline Dumbbell",4,10,26),EX("Cable Fly",3,14,20)];
    w.tue=[EX("Squat",4,8,85),EX("Leg Extension",3,14,50),EX("Calf Raise",4,15,55)];
    w.wed=[EX("Pull-Up",4,8),EX("Barbell Row",4,10,55),EX("Lat Pulldown",3,12,60)];
    w.thu=[EX("Shoulder Press",4,10,24),EX("Lateral Raise",4,14,10),EX("Rear Delt Fly",3,15,12)];
    w.fri=[EX("Deadlift",4,6,115),EX("Biceps Curl",3,12,14),EX("Triceps Pushdown",3,12,30)];
    return w},
  "بوكس + حديد":()=>{const w=emptyWeek();
    w.mon=[EX("Corde à sauter",5,60),EX("Shadow Boxing",4,120),EX("Sac de frappe",6,90),EX("Gainage",3,45)];
    w.tue=[EX("Squat",4,8,70),EX("Bench Press",4,8,65),EX("Seated Row",3,12,50)];
    w.thu=[EX("Shadow Boxing",5,120),EX("Sac de frappe",6,90),EX("Pompes",4,20),EX("Gainage",3,60)];
    w.fri=[EX("Deadlift",4,6,100),EX("Shoulder Press",3,10,22),EX("Pull-Up",3,8)];
    w.sat=[EX("Sparring",6,120),EX("Corde à sauter",5,60),EX("Crunch",3,20)];
    return w}
};
const TEMPLATE_KEYS=Object.keys(WEEK_TEMPLATES);
function seedWeights(t,base){
  return [0,14,28,42,56].map((ago,i)=>({exercise:"Bench Press",kg:base+i*5,date:t-(56-ago)*DAY}))
    .concat([0,21,42].map((ago,i)=>({exercise:"Squat",kg:base+25+i*7.5,date:t-(42-ago)*DAY})));
}

/* ================= demo data ================= */
function seed(){
  const t=now();
  const M=(name,phone,days,plan,frozen)=>({id:Math.random().toString(36).slice(2,9),name,phone,expiry:t+days*DAY,plan:plan||"شهر — حديد + ملاكمة",frozen:!!frozen,joined:t-(40+Math.floor(Math.random()*160))*DAY,qrSecret:genQrSecret()});
  const members=[
    M("يوسف العلوي","0612345678",24),M("سفيان بنعمر","0661987654",3),M("أمين الرامي","0670456123",1),
    M("خديجة مرابط","0698765432",18,"شهر — حديد + ملاكمة"),M("حمزة الإدريسي","0611223344",6),
    M("مريم التازي","0655443322",27,"3 شهور — كلشي"),M("عمر الفاسي","0622334455",-4),
    M("ياسين الحمداوي","0633445566",12),M("سلمى بناني","0644556677",5,"شهر — حديد + ملاكمة"),
    M("رضا الشرقاوي","0655667788",31),M("نادية العلمي","0666778899",15),M("كريم الوزاني","0677889900",2),
    M("هشام برادة","0688990011",44,"3 شهور — كلشي"),M("فاطمة الزهراء ناجي","0699001122",9),
    M("أنس الصقلي","0600112233",20,"شهر — حديد",true)
  ];
  members.forEach((m,i)=>{
    m.program=WEEK_TEMPLATES[TEMPLATE_KEYS[i%TEMPLATE_KEYS.length]]();
    m.weights=seedWeights(t,45+(i%6)*7.5);
    m.bodyWeights=[];
  });
  const pays=[];members.forEach((m,i)=>{if(i%3!==2)pays.push({id:"p"+i,member:m.name,amount:m.plan.includes("3 شهور")?600:250,date:t-(i*2+1)*DAY,method:i%2?"كاش":"تحويل"})});
  return {
    members,payments:pays,
    checkins:[{name:"يوسف العلوي",time:t-3*36e5},{name:"خديجة مرابط",time:t-2*36e5},{name:"ياسين الحمداوي",time:t-5e6},{name:"مريم التازي",time:t-18e5}],
    prices:[{name:"شهر — حديد",amount:200,per:"/ شهر",feats:["الماكينات والأوزان","فضاء الكاليستينيكس","QR الدخول في التلفون"]},
            {name:"شهر — حديد + ملاكمة",amount:250,per:"/ شهر",hot:true,feats:["كلشي ديال الحديد","حصص الملاكمة: الثلاثاء، الخميس والسبت","البرنامج وسجل الأوزان","QR الدخول في التلفون"]},
            {name:"3 شهور — كلشي",amount:600,per:"/ 3 شهور",feats:["حديد + ملاكمة + كونكيدو","3 شهور باشتراك واحد","البرنامج وسجل الأوزان"]}],
    classes:[{id:"c1",name:"الملاكمة — الصغار",day:"الثلاثاء والخميس والسبت",time:"19:30",end:"20:30",cap:99,booked:[]},
             {id:"c2",name:"الملاكمة — الكبار",day:"الثلاثاء والخميس والسبت",time:"20:30",end:"22:00",cap:99,booked:[]},
             {id:"c3",name:"الكونكيدو — الصغار",day:"الاثنين والأربعاء والجمعة",time:"19:00",end:"20:00",cap:99,booked:[]},
             {id:"c4",name:"الكونكيدو — الكبار",day:"الاثنين والأربعاء والجمعة",time:"20:00",end:"21:00",cap:99,booked:[]}],
    tips:[{title:"قبل التمرين",body:"سخن 8 دقائق قبل ما تهز الثقيل، المفاصل ديالك غادي تشكرك من بعد."},
          {title:"البروتين",body:"حاول توصل لحوالي 1.6 غرام بروتين لكل كيلو من وزنك، موزعة على النهار."},
          {title:"الملاكمة",body:"القدمين قبل اليدين: الحركة الصحيحة كتجي من الرجلين، ماشي غير من الدراع."},
          {title:"النوم",body:"العضلة كتكبر ونتا ناعس. 7 حتى 8 سوايع نوم جزء من البرنامج، ماشي رفاهية."}],
    me:0
  };
}
let S;
try{S=JSON.parse(localStorage.getItem("starfitness_demo_v2"))||seed()}catch(e){S=seed()}
const save=()=>{try{if(typeof demoMode!=="undefined"&&demoMode)return;localStorage.setItem("starfitness_demo_v2",JSON.stringify(S))}catch(e){}};
/* The signed-in member's OWN record, loaded from their account (see the
   account-data section below). While it is set, me() is that member and
   nobody else: their program, lift log, body-weight log and bookings
   are theirs alone, identical on every login and every device. With
   nobody signed in it falls back to the local demo member, which the
   member space never shows without a real account anyway. */
let accountMember=null;
const me=()=>accountMember||S.members[S.me]||S.members[0];
/* Every change to the member's own data goes through here: local save
   plus a sync into the account itself. */
function saveMemberData(){save();try{markAccountDirty()}catch(e){}}
/* Upgrade saved demo data: every member gets their own week + weight log.
   The old single list / Bench-only log of the demo member is carried over. */
(function ensureMemberPrograms(){
  let changed=false;
  const seenIds=new Set(),seenSecrets=new Set();
  S.members.forEach((m,i)=>{
    /* Privacy: members are never photographed. Strip any photo field an
       older saved copy may carry; members are shown by initials only. */
    ["photo","photoUrl","image","avatar","picture","img"].forEach(k=>{
      if(k in m){delete m[k];changed=true}
    });
    /* Every member must own a distinct id AND a distinct QR secret:
       a duplicate would make one person's QR open another's record. */
    if(!m.id||seenIds.has(m.id)){m.id=genMemberId();changed=true}
    seenIds.add(m.id);
    if(!m.qrSecret||seenSecrets.has(m.qrSecret)){m.qrSecret=genQrSecret();changed=true}
    seenSecrets.add(m.qrSecret);
    if(!m.program||typeof m.program!=="object"){m.program=WEEK_TEMPLATES[TEMPLATE_KEYS[i%TEMPLATE_KEYS.length]]();changed=true}
    DAYS.forEach(d=>{if(!Array.isArray(m.program[d.id])){m.program[d.id]=[];changed=true}});
    if(!Array.isArray(m.weights)){m.weights=seedWeights(now(),45+(i%6)*7.5);changed=true}
    if(!Array.isArray(m.bodyWeights)){m.bodyWeights=[];changed=true}
  });
  if(Array.isArray(S.myProgram)&&S.myProgram.length){
    me().program[todayId()]=S.myProgram.map(e=>({name:e.name,sets:e.sets,reps:e.reps,kg:e.kg||0,done:!!e.done}));
    delete S.myProgram;changed=true;
  }
  if(Array.isArray(S.weights)&&S.weights.length){
    me().weights=S.weights.map(w=>({exercise:w.exercise||"Bench Press",kg:w.kg,date:w.date}));
    delete S.weights;changed=true;
  }
  if(S.readyPrograms){delete S.readyPrograms;changed=true}
  if(changed)save();
})();
const progOf=m=>m.program;
const dayEx=(m,day)=>progOf(m)[day]||[];
const trainingDays=m=>DAYS.filter(d=>dayEx(m,d.id).length).length;
const totalEx=m=>DAYS.reduce((a,d)=>a+dayEx(m,d.id).length,0);
const weightsFor=(m,ex)=>m.weights.filter(w=>w.exercise===ex).sort((a,b)=>a.date-b.date);
const lastWeight=(m,ex)=>{const w=weightsFor(m,ex);return w.length?w[w.length-1]:null};
const exerciseNames=m=>[...new Set(DAYS.flatMap(d=>dayEx(m,d.id).map(e=>e.name)).concat(m.weights.map(w=>w.exercise)))];
function logWeight(m,exercise,kg){
  m.weights.push({exercise,kg,date:now()});
  DAYS.forEach(d=>dayEx(m,d.id).forEach(e=>{if(e.name===exercise)e.kg=kg}));
}

/* ================= music (WebAudio, very low) ================= */
let AC=null,master=null,musicOn=false,chordTimer=null;
const CHORDS=[[220,261.6,329.6],[174.6,220,261.6],[196,246.9,293.7],[164.8,196,246.9]];
let chordIdx=0;
function setMusicUI(){
  const b=$("musicBtn");if(!b)return;
  b.classList.toggle("playing",musicOn);
  b.setAttribute("aria-pressed",musicOn?"true":"false");
  b.setAttribute("aria-label",musicOn?"إيقاف الموسيقى":"تشغيل الموسيقى");
  const l=$("musicLabel");if(l)l.textContent=musicOn?"خدامة":"واقفة";b.title=musicOn?"الموسيقى خدامة — اضغط باش توقفها":"الموسيقى واقفة — اضغط باش تشغلها";
}
function playChordLoop(){
  clearTimeout(chordTimer);
  if(!musicOn||!AC)return;
  const notes=CHORDS[chordIdx++%CHORDS.length],t=AC.currentTime;
  notes.forEach((f,i)=>{
    const o=AC.createOscillator(),g=AC.createGain();
    o.type=i?"sine":"triangle";o.frequency.value=f;
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(i?0.16:0.22,t+1.4);
    g.gain.linearRampToValueAtTime(0,t+4.4);
    o.connect(g);g.connect(master);o.start(t);o.stop(t+4.6);
  });
  const b=AC.createOscillator(),bg=AC.createGain();
  b.type="sine";b.frequency.value=notes[0]/2;
  bg.gain.setValueAtTime(0,t);bg.gain.linearRampToValueAtTime(0.3,t+0.4);bg.gain.linearRampToValueAtTime(0,t+3.8);
  b.connect(bg);bg.connect(master);b.start(t);b.stop(t+4);
  chordTimer=setTimeout(playChordLoop,4200);
}
async function toggleMusic(){
  try{
    if(!AC){
      AC=new (window.AudioContext||window.webkitAudioContext)();
      master=AC.createGain();master.gain.value=0;
      const lp=AC.createBiquadFilter();lp.type="lowpass";lp.frequency.value=900;
      master.connect(lp);lp.connect(AC.destination);
    }
    if(!musicOn){
      await AC.resume();
      musicOn=true;setMusicUI();
      master.gain.cancelScheduledValues(AC.currentTime);
      master.gain.linearRampToValueAtTime(0.055,AC.currentTime+1.2);
      playChordLoop();
      toast("الموسيقى خدامة — بصوت ناقص");
    }else{
      musicOn=false;setMusicUI();clearTimeout(chordTimer);
      master.gain.cancelScheduledValues(AC.currentTime);
      master.gain.linearRampToValueAtTime(0,AC.currentTime+0.5);
      toast("وقفات الموسيقى");
    }
  }catch(e){musicOn=false;setMusicUI();toast("الموسيقى ما قدراتش تخدم في هاد المتصفح")}
  vibrate(15);
}
$("musicBtn").addEventListener("click",e=>{e.stopPropagation();toggleMusic()});
setMusicUI();
function beep(ok){
  if(!AC)return;if(AC.state==="suspended")AC.resume();const t=AC.currentTime,o=AC.createOscillator(),g=AC.createGain();
  o.type="sine";o.frequency.setValueAtTime(ok?880:220,t);if(ok)o.frequency.setValueAtTime(1320,t+0.12);
  g.gain.setValueAtTime(0.12,t);g.gain.exponentialRampToValueAtTime(0.001,t+(ok?0.35:0.5));
  o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+0.55);
}

/* ================= toast / modal / particles ================= */
let toastT;
function toast(msg){$("toastTxt").textContent=msg;$("toast").classList.add("show");clearTimeout(toastT);toastT=setTimeout(()=>$("toast").classList.remove("show"),3200)}
function openModal(html){$("sheet").innerHTML='<div class="sheet-close-row"><button class="sheet-close" onclick="closeModal()" aria-label="سد">✕</button></div>'+html;$("modal").classList.add("on")}
function closeModal(){$("modal").classList.remove("on")}
$("modal").addEventListener("click",e=>{if(e.target.id==="modal")closeModal()});
function burst(x,y){
  if(reduced)return;
  for(let i=0;i<26;i++){const p=document.createElement("div");p.className="particle";
    p.style.background=["#f0c800","#fff","#f0c800"][i%3];p.style.left=x+"px";p.style.top=y+"px";document.body.appendChild(p);
    const a=Math.random()*Math.PI*2,d=70+Math.random()*130;
    p.animate([{transform:"translate(0,0) rotate(0)",opacity:1},{transform:`translate(${Math.cos(a)*d}px,${Math.sin(a)*d+90}px) rotate(${Math.random()*540}deg)`,opacity:0}],{duration:850+Math.random()*450,easing:"cubic-bezier(.2,.8,.3,1)"}).onfinish=()=>p.remove()}
}
document.addEventListener("click",e=>{
  const b=e.target.closest(".btn");if(!b)return;
  const r=b.getBoundingClientRect(),s=document.createElement("span");s.className="ripple";
  const d=Math.max(r.width,r.height);s.style.width=s.style.height=d+"px";
  s.style.left=(e.clientX-r.left-d/2)+"px";s.style.top=(e.clientY-r.top-d/2)+"px";
  b.appendChild(s);setTimeout(()=>s.remove(),650);
});

/* ================= auth: email + password, Gmail code once =================
   Real accounts via Supabase Auth. Signing up sends a confirmation
   code to the member's Gmail once; after that, email + password
   logs straight in with no code. A code is only sent again for a
   forgotten password or the optional code-login tab. */
const SUPABASE_URL="https://ekfjbzjshkintbntbuho.supabase.co";
const SUPABASE_KEY="sb_publishable_xMkMRd2ouzOtQ3k4fHFsfA_FQYf5jxh";
let sb=null;
try{sb=window.supabase.createClient(SUPABASE_URL,SUPABASE_KEY)}catch(e){sb=null}
let currentUser=null;          /* signed-in Supabase user, or null */
/* No member/owner choice anywhere: one login, and the account itself
   (Supabase app_metadata role) decides what opens after sign-in. */
let demoMode=false;            /* demo entry removed: real account only, never set true */
let realS=null;                /* real dataset parked while demo runs on seed() */
function restoreRealData(){if(realS){S=realS;realS=null}}
let selectedPlan="";           /* plan picked on pricing: interest only, never activates */
let pendingBooking="";         /* boxing class picked before login/demo */
let intendedView="auto";   /* auto = land by account role; or a specific view */
let authCtx={type:"signup",email:""};  /* signup | email | recovery */
let suppressAuthProceed=false; /* while a form handler drives the login itself */
/* Owner dashboard opens only for the account Supabase marks as owner
   (app_metadata role, set server-side in the dashboard — a member
   cannot grant it to themselves). */
const isOwnerAccount=()=>{
  if(!currentUser)return false;
  const md=currentUser.app_metadata||{};
  return md.role==="owner"||(Array.isArray(md.roles)&&md.roles.includes("owner"));
};
const canOwner=()=>isOwnerAccount();
const hasAccess=()=>!!currentUser;
const OWNER_DENIED="هاد الحساب ماشي حساب صاحب الصالة. لوحة التحكم كتفتح غير لحساب صاحب الصالة المصرّح بيه.";
/* Every owner-only action re-checks this itself, so no member-side
   button, view or stray call can renew/freeze/edit a subscription. */
function ownerOnly(){if(canOwner())return true;toast(OWNER_DENIED);vibrate([70,50,70]);return false}
let resendTimer=null,resendLeft=0;
const authName=()=>currentUser?((currentUser.user_metadata||{}).full_name||""):"";
const validEmail=e=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e);
function authMsg(txt,kind){
  const m=$("authMsg");m.textContent=txt||"";m.className=txt?(kind||"err"):"";
}
function authBusy(btnId,busy,label){
  const b=$(btnId);if(!b)return;
  b.disabled=busy;
  if(busy){b.dataset.label=b.textContent;b.textContent="كنتحققو… صبر شوية"}
  else if(label||b.dataset.label)b.textContent=label||b.dataset.label;
}
function authErrorText(err){
  const m=((err&&err.message)||"").toLowerCase(),code=(err&&err.code)||"";
  if(code==="invalid_credentials"||m.includes("invalid login"))return "الإيميل ولا كلمة السر غلط. تأكد منهم وعاود، ولا دخل بالكود من 6 أرقام اللي كيوصلك في Gmail ديالك.";
  if(code==="user_already_exists"||m.includes("already registered"))return "هاد الإيميل مسجل من قبل. سجل الدخول بيه، ولا دخل بالكود من 6 أرقام في Gmail ديالك.";
  if(m.includes("different from the old")||m.includes("same as the old")||code==="same_password")return "كلمة السر الجديدة هي نفسها القديمة. اختار وحدة أخرى مختلفة عليها.";
  if(m.includes("password should be")||code==="weak_password")return "كلمة السر قصيرة. خاصها على الأقل 6 حروف ولا أرقام.";
  if(m.includes("rate limit")||m.includes("too many")||code==="over_email_send_rate_limit")return "تصيفطو بزاف ديال الإيميلات في وقت قصير. صبر شوية وعاود.";
  if(m.includes("token")||m.includes("otp")||code==="otp_expired")return "الكود غلط ولا سالات الصلاحية ديالو. طلب كود جديد من 6 أرقام ودخلو بسرعة.";
  if(m.includes("signups not allowed"))return "هاد الإيميل ما مسجلش عندنا بعد. قاد حساب جديد أولاً وغادي يوصلك كود التأكيد من 6 أرقام في Gmail ديالك.";
  if(m.includes("failed to fetch")||m.includes("network"))return "مشكل في الاتصال. تأكد من الإنترنت وعاود.";
  return "وقع مشكل: "+((err&&err.message)||"عاود المحاولة");
}
const authRedirect=()=>"https://aoulkadi.github.io/star-fitness-member/";
function needSb(){
  if(sb)return true;
  authMsg("تعذر الاتصال بخدمة تسجيل الدخول. تأكد من الإنترنت وعاود تحميل الصفحة.");
  return false;
}
const AUTH_TITLES={
  login:["تسجيل الدخول","دخل بالإيميل وكلمة السر ديالك، وإلا كانو صحيحين غادي تدخل نيشان للحساب ديالك — بلا كود."],
  signup:["حساب جديد ★","قاد حسابك بالإيميل وكلمة سر من اختيارك، وغادي يوصلك كود التأكيد من 6 أرقام في Gmail ديالك."],
  otp:["الدخول بالكود","بلا كلمة سر: دخل الإيميل ديالك وغادي يوصلك كود الدخول من 6 أرقام في Gmail ديالك."],
  forgot:["نسيت كلمة السر؟","دخل الإيميل ديالك وغادي يوصلك كود من 6 أرقام في Gmail ديالك باش تقاد كلمة سر جديدة."]
};
function switchAuthTab(tab){
  authMsg("");
  $("codeStep").hidden=true;
  ["login","signup","otp","forgot"].forEach(t=>$(t+"Form").hidden=t!==tab);
  document.querySelectorAll("#authTabs button").forEach(b=>b.classList.toggle("on",b.dataset.tab===tab));
  $("authTabs").style.display=tab==="forgot"?"none":"";
  const t=AUTH_TITLES[tab];$("authTitle").textContent=t[0];$("authSub").textContent=t[1];$("authSub").style.display="";$("authFootNote").style.display="";updateChosenPlan();
  vibrate(10);
  const first=$(tab==="login"?"liEmail":tab==="signup"?"suName":tab==="otp"?"otpEmail":"fpEmail");
  if(first&&matchMedia("(min-width:760px)").matches)setTimeout(()=>first.focus({preventScroll:true}),80);
}
function updateChosenPlan(){
  const el=$("chosenPlan");if(!el)return;
  el.classList.toggle("on",!!selectedPlan);
  el.textContent=selectedPlan?("العرض اللي اخترتي: "+selectedPlan+". مرحباً بيك توجه للصالة للبلاصة فين كيخلصو وخلّص تمّا كاش، وصاحب الصالة غادي يفتح ليك الاشتراك مباشرة."):"";
}
function openAuth(tab){
  updateChosenPlan();
  $("auth").classList.add("on");
  document.body.style.overflow="hidden";
  switchAuthTab(tab||"login");
}
function closeAuth(){
  $("auth").classList.remove("on");
  document.body.style.overflow="";
  authMsg("");
}
function togglePw(id,btn){
  const i=$(id),show=i.type==="password";
  i.type=show?"text":"password";btn.textContent=show?"خبي":"بين";btn.setAttribute("aria-label",show?"خبي كلمة السر":"بين كلمة السر");i.focus();
}
function showCodeStep(type,email,note,prefillCode){
  authCtx={type,email};
  ["login","signup","otp","forgot"].forEach(t=>$(t+"Form").hidden=true);
  $("authTabs").style.display="none";
  $("codeStep").hidden=false;
  $("codeEmail").textContent=email||"Gmail ديالك";
  $("codeEmailField").hidden=!!email;
  if(email)$("codeEmailInput").value=email;
  $("newPassField").hidden=type!=="recovery";
  $("authTitle").textContent=type==="recovery"?"كود تبديل كلمة السر":type==="email"?"كود الدخول":"تأكيد الإيميل ✉";
  $("authSub").textContent=note||"دخل الكود من 6 أرقام اللي وصلك في Gmail ديالك باش نكملو.";
  $("authFootNote").style.display="none";
  const digits=String(prefillCode||"").replace(/\D/g,"").slice(0,6);
  document.querySelectorAll("#codeBoxes input").forEach((i,j)=>i.value=digits[j]||"");
  startResendCooldown();
  setTimeout(()=>{const f=document.querySelector("#codeBoxes input");if(f)f.focus({preventScroll:true})},120);
  vibrate([30,40,60]);
}
function backFromCode(){
  clearInterval(resendTimer);
  switchAuthTab(authCtx.type==="recovery"?"forgot":authCtx.type==="email"?"otp":"signup");
}
function startResendCooldown(){
  clearInterval(resendTimer);resendLeft=60;
  const b=$("resendBtn");
  const paint=()=>{b.disabled=resendLeft>0;
    b.textContent=resendLeft>0?"عاود صيفط الكود بعد "+resendLeft+" ثانية":"ما وصلنيش الكود — عاود صيفطو"};
  paint();
  resendTimer=setInterval(()=>{resendLeft--;if(resendLeft<=0)clearInterval(resendTimer);paint()},1000);
}
async function resendAuthCode(){
  if(!needSb()||resendLeft>0)return;
  const email=authCtx.email||$("codeEmailInput").value.trim().toLowerCase();
  if(!validEmail(email)){authMsg("دخل الإيميل اللي وصلك فيه الكود أولاً");return}
  authCtx.email=email;authMsg("");
  let r;
  if(authCtx.type==="signup")r=await sb.auth.resend({type:"signup",email});
  else if(authCtx.type==="email")r=await sb.auth.signInWithOtp({email,options:{shouldCreateUser:false}});
  else r=await sb.auth.resetPasswordForEmail(email,{redirectTo:authRedirect()});
  if(r.error){authMsg(authErrorText(r.error));return}
  authMsg("تصيفط كود جديد من 6 أرقام ل "+email+" — شوف Gmail ديالك ✉","ok");
  startResendCooldown();vibrate([30,40,60]);
}
let lastProceed=0;
function proceedAfterAuth(welcome){
  if(Date.now()-lastProceed<1600)return; /* form + auth listener can both fire */
  lastProceed=Date.now();
  demoMode=false;restoreRealData();
  loadAccountData();refreshAccountData();
  closeAuth();
  const owner=isOwnerAccount();
  mode=owner?"owner":"member";
  updateAuthUI();
  refreshQrForAccount();
  let dest=intendedView;
  if(pendingBooking)dest="member";
  else if(!dest||dest==="auto")dest=owner?"owner":"member";
  else if((dest==="owner"||dest==="door")&&!owner){dest="member";welcome=OWNER_DENIED}
  intendedView="auto";
  go(dest);
  if(pendingBooking){const id=pendingBooking;pendingBooking="";setTimeout(()=>{go("member");const c=S.classes.find(x=>x.id===id);if(c&&!isBooked(c))bookClass(id)},80)}
  if(selectedPlan)welcome=(welcome||"مرحباً بيك")+" — العرض المختار: "+selectedPlan+". مرحباً بيك توجه للصالة تخلص تمّا كاش، وصاحب الصالة غادي يفتح ليك الاشتراك مباشرة.";
  vibrate([50,60,50,60,140]);beep(true);burst(innerWidth/2,innerHeight*.45);
  toast(welcome||("مرحباً بيك"+(authName()?" "+authName().split(" ")[0]:"")+" في Star Fitness ★"));
}
async function handleLogin(e){
  e.preventDefault();if(!needSb())return;
  const email=$("liEmail").value.trim().toLowerCase(),pass=$("liPass").value;
  if(!validEmail(email)){authMsg("دخل إيميل صحيح، مثال: name@gmail.com");return}
  if(!pass){authMsg("دخل كلمة السر ديالك");return}
  authMsg("");authBusy("liBtn",true);
  suppressAuthProceed=true;
  const {data,error}=await sb.auth.signInWithPassword({email,password:pass});
  if(error){
    suppressAuthProceed=false;authBusy("liBtn",false);
    if(error.code==="email_not_confirmed"||/not confirmed/i.test(error.message||"")){
      authMsg("الإيميل ديالك مازال ما تأكدش. صيفطنا ليك كود تأكيد جديد من 6 أرقام في Gmail ديالك، دخلو هنا باش يتفتح الحساب.","info");
      showCodeStep("signup",email,"الحساب موجود، خاص غير تأكيد الإيميل بالكود من 6 أرقام اللي وصلك في Gmail ديالك.");
      sb.auth.resend({type:"signup",email});
      return;
    }
    authMsg(authErrorText(error));vibrate([70,50,70]);return;
  }
  /* Email + password correct = straight into the account, no Gmail
     code. The code is only for confirming a brand-new account,
     recovering a forgotten password, or the code-login tab. */
  currentUser=data.user;
  suppressAuthProceed=false;authBusy("liBtn",false);
  proceedAfterAuth();
}
async function handleSignup(e){
  e.preventDefault();if(!needSb())return;
  const name=$("suName").value.trim(),phone=$("suPhone").value.trim();
  const email=$("suEmail").value.trim().toLowerCase();
  const pass=$("suPass").value,pass2=$("suPass2").value;
  if(name.length<2){authMsg("دخل الاسم الكامل ديالك");return}
  if(!validEmail(email)){authMsg("دخل إيميل صحيح، مثال: name@gmail.com — الكود من 6 أرقام غادي يوصلك فيه");return}
  if(pass.length<6){authMsg("كلمة السر خاصها على الأقل 6 حروف ولا أرقام");return}
  if(pass!==pass2){authMsg("كلمة السر ما متطابقاش في الخانتين. عاود تأكد منها");return}
  authMsg("");authBusy("suBtn",true);
  const {data,error}=await sb.auth.signUp({email,password:pass,
    options:{data:{full_name:name,phone:phone||null},
             emailRedirectTo:authRedirect()}});
  authBusy("suBtn",false);
  if(error){authMsg(authErrorText(error));vibrate([70,50,70]);return}
  if(data.session&&data.user){currentUser=data.user;proceedAfterAuth("تقاد الحساب ديالك — مرحباً بيك "+name.split(" ")[0]+" ★");return}
  if(data.user&&Array.isArray(data.user.identities)&&data.user.identities.length===0){
    authMsg("هاد الإيميل مسجل من قبل. سجل الدخول بيه، ولا دخل بالكود من 6 أرقام اللي كيوصلك في Gmail ديالك.","info");
    switchAuthTab("login");$("liEmail").value=email;return;
  }
  showCodeStep("signup",email,"تقاد الحساب! بقى غير تأكيد الإيميل: دخل الكود من 6 أرقام اللي وصلك في Gmail ديالك.");
  authMsg("تصيفط كود التأكيد من 6 أرقام ل "+email+" ✉","ok");
}
async function handleOtpLogin(e){
  e.preventDefault();if(!needSb())return;
  const email=$("otpEmail").value.trim().toLowerCase();
  if(!validEmail(email)){authMsg("دخل إيميل صحيح، مثال: name@gmail.com");return}
  authMsg("");authBusy("otpBtn",true);
  const {error}=await sb.auth.signInWithOtp({email,options:{shouldCreateUser:false}});
  authBusy("otpBtn",false);
  if(error){authMsg(authErrorText(error));vibrate([70,50,70]);return}
  showCodeStep("email",email,"تصيفط ليك كود الدخول من 6 أرقام في Gmail ديالك. دخلو هنا وتدخل مباشرة، بلا كلمة سر.");
}
async function handleForgot(e){
  e.preventDefault();if(!needSb())return;
  const email=$("fpEmail").value.trim().toLowerCase();
  if(!validEmail(email)){authMsg("دخل إيميل صحيح، مثال: name@gmail.com");return}
  authMsg("");authBusy("fpBtn",true);
  const {error}=await sb.auth.resetPasswordForEmail(email,{redirectTo:authRedirect()});
  authBusy("fpBtn",false);
  if(error){authMsg(authErrorText(error));vibrate([70,50,70]);return}
  showCodeStep("recovery",email,"تصيفط ليك كود من 6 أرقام في Gmail ديالك. دخلو هنا وقاد كلمة سر جديدة ديالك.");
}
async function copyText(txt){
  try{await navigator.clipboard.writeText(txt);return true}catch(e){}
  try{
    const ta=document.createElement("textarea");ta.value=txt;
    ta.style.position="fixed";ta.style.opacity="0";document.body.appendChild(ta);
    ta.select();const ok=document.execCommand("copy");ta.remove();return ok;
  }catch(e){return false}
}
async function copyAuthCode(){
  const code=[...document.querySelectorAll("#codeBoxes input")].map(i=>i.value).join("");
  if(code.length<6){authMsg("الكود مازال ما كاملش: دخل الأرقام الستة أولاً، ومن بعد كليكي على «انسخ الكود».","info");return}
  if(await copyText(code)){authMsg("تنسخ الكود "+code+" ✓ دابا تقدر تلصقو في أي بلاصة.","ok");vibrate([30,40,60])}
  else authMsg("المتصفح ما خلاش النسخ بوحدو. الكود هو "+code+" — سيليكتيه وانسخو بيدك.","info");
}
async function pasteAuthCode(){
  let txt="";
  try{txt=await navigator.clipboard.readText()}catch(e){txt=""}
  const digits=String(txt||"").replace(/\D/g,"").slice(0,6);
  if(digits.length<6){
    authMsg("ما لقينا حتى كود منسوخ. انسخ الكود من 6 أرقام من الإيميل، ولا لصقو بضغطة مطولة في أول خانة، ولا دخلو بيدك.","info");
    const f=document.querySelector("#codeBoxes input");if(f)f.focus();
    return;
  }
  const boxes=[...document.querySelectorAll("#codeBoxes input")];
  digits.split("").forEach((d,j)=>{if(boxes[j])boxes[j].value=d});
  authMsg("");
  verifyAuthCode();
}
async function verifyAuthCode(){
  if(!needSb())return;
  const token=[...document.querySelectorAll("#codeBoxes input")].map(i=>i.value).join("");
  if(token.length<6){authMsg("دخل الكود كامل ديال 6 أرقام اللي وصلك في Gmail");return}
  if(!authCtx.email){
    const em=$("codeEmailInput").value.trim().toLowerCase();
    if(!validEmail(em)){authMsg("دخل الإيميل اللي وصلك فيه الكود، مثال: name@gmail.com");$("codeEmailInput").focus();return}
    authCtx.email=em;
  }
  if(authCtx.type==="recovery"&&$("newPass").value.length<6){
    authMsg("قاد كلمة سر جديدة على الأقل 6 حروف ولا أرقام");return}
  authMsg("");authBusy("verifyBtn",true);
  const {data,error}=await sb.auth.verifyOtp({email:authCtx.email,token,type:authCtx.type});
  if(error){authBusy("verifyBtn",false);authMsg(authErrorText(error));vibrate([70,50,70]);return}
  currentUser=data.user;
  if(authCtx.type==="recovery"){
    const r=await sb.auth.updateUser({password:$("newPass").value});
    authBusy("verifyBtn",false);
    if(r.error){authMsg(authErrorText(r.error));return}
    proceedAfterAuth("تبدلات كلمة السر ديالك ✓ مرحباً بيك من جديد ★");
    return;
  }
  authBusy("verifyBtn",false);
  proceedAfterAuth(authCtx.type==="signup"
    ?"تأكد الإيميل ديالك ✓ مرحباً بيك في Star Fitness ★"
    :"دخلتي بالكود ✓ مرحباً بيك في Star Fitness ★");
}
function updateAuthUI(){
  const b=$("authBtn");
  if(currentUser){
    const n=authName();
    b.textContent=(n?n.split(" ")[0]:currentUser.email.split("@")[0])+" ▾";
    b.classList.add("signed");b.title=currentUser.email;
  }else{
    b.textContent="تسجيل الدخول";b.classList.remove("signed");b.title="";closeAccountMenu();
  }
  if(typeof mode!=="undefined")mode=currentUser&&isOwnerAccount()?"owner":"member";
  if(typeof renderNav==="function"&&typeof mode!=="undefined")renderNav();
}
function closeAccountMenu(){
  const m=$("accountMenu");if(m)m.classList.remove("on");
  const b=$("authBtn");if(b)b.setAttribute("aria-expanded","false");
}
function positionAccountMenu(){
  const m=$("accountMenu"),b=$("authBtn");if(!m||!b)return;
  const r=b.getBoundingClientRect(),w=m.offsetWidth||340;
  m.style.top=(r.bottom+10)+"px";
  m.style.left=Math.max(12,Math.min(r.left,innerWidth-w-12))+"px";
}
function openAccountMenu(){
  if(!currentUser){intendedView="auto";openAuth("login");return}
  const n=authName(),phone=(currentUser.user_metadata||{}).phone||"";
  const owner=isOwnerAccount();
  $("accountMenu").innerHTML=`
    <div class="acct-head"><div class="avatar">${initials(n||currentUser.email)}</div>
      <div class="grow"><b>${n?esc(n):"الحساب ديالي"}</b>
      <span>${owner?"حساب Admin ★ — "+esc(adminTitle()):"حساب عضو"} · مسجل الدخول ✓</span></div></div>
    <div class="acct-info">
      <div><span>الإيميل</span><b dir="ltr">${esc(currentUser.email)}</b></div>
      ${phone?`<div><span>نمرة واتساب</span><b class="num" dir="ltr">${esc(phone)}</b></div>`:""}
      <div><span>تأكيد الإيميل</span><b>مؤكد ✓</b></div>
      <div><span>نوع الحساب</span><b>${owner?"Admin ★ — "+esc(adminTitle()):"عضو"}</b></div>
    </div>
    <button class="acct-btn primary" onclick="closeAccountMenu();go('${owner?"owner":"member"}')"><span>${owner?"لوحة صاحب الصالة":"فضاء العضو — كود QR ديالي"}</span><span>★</span></button>
    ${owner?`<button class="acct-btn" onclick="closeAccountMenu();go('owner');setTimeout(()=>{const el=$('adminQrWrap');if(el)el.scrollIntoView({behavior:'smooth',block:'start'})},80)"><span>QR الإدارة ديالي ★</span><span>‹</span></button>`:""}
    <button class="acct-btn" onclick="closeAccountMenu();openChangePassword()"><span>تغيير كلمة السر</span><span>‹</span></button>
    <button class="acct-btn danger" onclick="logout()"><span>تسجيل الخروج</span><span>‹</span></button>`;
  $("accountMenu").classList.add("on");
  $("authBtn").setAttribute("aria-expanded","true");
  positionAccountMenu();
  vibrate(10);
}
function authButtonClick(){
  if(!currentUser){intendedView="auto";openAuth("login");return}
  if($("accountMenu").classList.contains("on"))closeAccountMenu();
  else openAccountMenu();
}
document.addEventListener("click",e=>{
  const m=$("accountMenu");
  if(m&&m.classList.contains("on")&&!e.target.closest("#accountMenu")&&!e.target.closest("#authBtn"))closeAccountMenu();
});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeAccountMenu()});
addEventListener("resize",()=>{if($("accountMenu").classList.contains("on"))positionAccountMenu()});
/* Signed-in user (member or owner) changes their own password:
   the current password is checked first, so a phone left open in
   someone else's hands cannot be used to take over the account. */
function cpMsg(txt,kind){
  const m=$("cpMsg");if(!m)return;
  m.textContent=txt||"";m.className=txt?(kind||"err"):"";
}
function openChangePassword(){
  if(!currentUser){intendedView="auto";openAuth("login");return}
  openModal(`<h3>بدل كلمة السر</h3>
    <p class="cp-note">دخل كلمة السر الحالية ديالك، ومن بعد قاد وحدة جديدة. من هنا لقدام غادي تدخل بالجديدة نيشان، بلا كود.</p>
    <div id="cpMsg" role="alert"></div>
    <form id="changePassForm" novalidate onsubmit="return handleChangePassword(event)">
      <div class="field"><label for="cpCurrent">كلمة السر الحالية</label>
        <div class="pw-wrap"><input id="cpCurrent" type="password" dir="ltr" autocomplete="current-password" placeholder="••••••••" required>
        <button type="button" class="pw-eye" onclick="togglePw('cpCurrent',this)" aria-label="بين ولا خبي كلمة السر">بين</button></div></div>
      <div class="field"><label for="cpNew">كلمة السر الجديدة (على الأقل 6 حروف ولا أرقام)</label>
        <div class="pw-wrap"><input id="cpNew" type="password" dir="ltr" autocomplete="new-password" placeholder="••••••••" required>
        <button type="button" class="pw-eye" onclick="togglePw('cpNew',this)" aria-label="بين ولا خبي كلمة السر">بين</button></div></div>
      <div class="field"><label for="cpNew2">عاود كلمة السر الجديدة</label>
        <div class="pw-wrap"><input id="cpNew2" type="password" dir="ltr" autocomplete="new-password" placeholder="••••••••" required>
        <button type="button" class="pw-eye" onclick="togglePw('cpNew2',this)" aria-label="بين ولا خبي كلمة السر">بين</button></div></div>
      <button class="btn" style="width:100%;margin-top:4px" type="submit" id="cpBtn">حفظ كلمة السر الجديدة ★</button>
    </form>
    <div class="auth-links">
      <button type="button" class="link-btn" onclick="forgotCurrentPassword()">نسيتي كلمة السر الحالية؟</button>
      <button type="button" class="link-btn" onclick="closeModal();openAccountMenu()">رجوع للحساب</button>
    </div>`);
  if(matchMedia("(min-width:760px)").matches)setTimeout(()=>{const f=$("cpCurrent");if(f)f.focus()},80);
}
function forgotCurrentPassword(){
  const email=currentUser?currentUser.email:"";
  closeModal();openAuth("forgot");
  if(email)$("fpEmail").value=email;
  authMsg("ما شي مشكل: صيفط كود 6 أرقام ل Gmail ديالك وقاد بيه كلمة سر جديدة.","info");
}
async function handleChangePassword(e){
  e.preventDefault();
  if(!currentUser){closeModal();intendedView="auto";openAuth("login");return false}
  if(!sb){cpMsg("تعذر الاتصال بخدمة تسجيل الدخول. تأكد من الإنترنت وعاود تحميل الصفحة.");return false}
  const current=$("cpCurrent").value,newPass=$("cpNew").value,newPass2=$("cpNew2").value;
  if(!current){cpMsg("دخل كلمة السر الحالية ديالك أولاً");$("cpCurrent").focus();return false}
  if(newPass.length<6){cpMsg("كلمة السر الجديدة خاصها على الأقل 6 حروف ولا أرقام");$("cpNew").focus();return false}
  if(newPass!==newPass2){cpMsg("كلمة السر الجديدة ما متطابقاش في الخانتين. عاود تأكد منها");$("cpNew2").focus();return false}
  if(newPass===current){cpMsg("كلمة السر الجديدة هي نفسها الحالية. اختار وحدة أخرى مختلفة عليها");$("cpNew").focus();return false}
  const btn=$("cpBtn");btn.disabled=true;btn.textContent="كنبدلوها… صبر شوية";
  cpMsg("");
  /* Verify the current password against the account before changing it. */
  suppressAuthProceed=true;
  const check=await sb.auth.signInWithPassword({email:currentUser.email,password:current});
  suppressAuthProceed=false;
  if(check.error){
    btn.disabled=false;btn.textContent="حفظ كلمة السر الجديدة ★";
    cpMsg(check.error.code==="invalid_credentials"||/invalid login/i.test(check.error.message||"")
      ?"كلمة السر الحالية غلط. تأكد منها وعاود، ولا ضغط على «نسيتي كلمة السر الحالية؟» من تحت."
      :authErrorText(check.error));
    vibrate([70,50,70]);$("cpCurrent").focus();return false;
  }
  if(check.data&&check.data.user)currentUser=check.data.user;
  const {data,error}=await sb.auth.updateUser({password:newPass});
  btn.disabled=false;btn.textContent="حفظ كلمة السر الجديدة ★";
  if(error){cpMsg(authErrorText(error));vibrate([70,50,70]);return false}
  if(data&&data.user)currentUser=data.user;
  updateAuthUI();closeModal();
  vibrate([50,60,50,60,140]);beep(true);
  toast("تبدلات كلمة السر ديالك ✓ من هنا لقدام دخل بالجديدة ★");
  return false;
}
async function saveRecoveryPassword(){
  if(!sb)return;
  const pass=$("recPass").value;
  if(pass.length<6){toast("كلمة السر خاصها على الأقل 6 حروف ولا أرقام");return}
  const {error}=await sb.auth.updateUser({password:pass});
  if(error){toast(authErrorText(error));return}
  closeModal();lastProceed=0;
  proceedAfterAuth("تبدلات كلمة السر ديالك ✓ مرحباً بيك من جديد ★");
}
async function logout(){
  closeAccountMenu();
  if(sb)await sb.auth.signOut();
  currentUser=null;clearAccountData();demoMode=false;restoreRealData();intendedView="auto";updateAuthUI();refreshQrForAccount();closeModal();
  go("home");vibrate(25);
  toast("تسجلتي الخروج. مرحباً بيك في أي وقت ★");
}
/* code boxes: auto-advance, backspace back, paste the whole code */
(function(){
  const boxes=[...document.querySelectorAll("#codeBoxes input")];
  boxes.forEach((box,i)=>{
    box.addEventListener("input",()=>{
      box.value=box.value.replace(/\D/g,"").slice(-1);
      if(box.value&&i<boxes.length-1)boxes[i+1].focus();
      if(boxes.every(b=>b.value))verifyAuthCode();
    });
    box.addEventListener("keydown",e=>{
      if(e.key==="Backspace"&&!box.value&&i>0)boxes[i-1].focus();
      if(e.key==="Enter")verifyAuthCode();
    });
    box.addEventListener("paste",e=>{
      e.preventDefault();
      const digits=((e.clipboardData||window.clipboardData).getData("text")||"").replace(/\D/g,"").slice(0,6);
      digits.split("").forEach((d,j)=>{if(boxes[j])boxes[j].value=d});
      const next=boxes[Math.min(digits.length,5)];if(next)next.focus();
      if(digits.length===6)verifyAuthCode();
    });
  });
  $("loginForm").addEventListener("submit",handleLogin);
  $("signupForm").addEventListener("submit",handleSignup);
  $("otpForm").addEventListener("submit",handleOtpLogin);
  $("forgotForm").addEventListener("submit",handleForgot);
  document.addEventListener("keydown",e=>{
    if(e.key==="Escape"&&$("auth").classList.contains("on"))closeAuth();
  });
})();
/* Email "نسخ الكود" button lands here as ?code=XXXXXX (optionally
   &email=…&type=signup|email|recovery): the code is copied to the
   clipboard automatically and prefilled in the boxes, so the member
   never has to select it by hand in Gmail. */
async function handleCodeParam(){
  const q=new URLSearchParams(location.search);
  const code=(q.get("code")||"").replace(/\D/g,"").slice(0,6);
  if(code.length<6)return false;
  const email=(q.get("email")||"").trim().toLowerCase();
  const rawType=(q.get("type")||"").toLowerCase();
  const type=rawType==="recovery"?"recovery":(rawType==="email"||rawType==="magiclink"||rawType==="otp")?"email":"signup";
  q.delete("code");q.delete("email");q.delete("type");
  history.replaceState(null,"",location.pathname+(q.toString()?"?"+q.toString():""));
  intendedView="auto";
  openAuth("login");
  showCodeStep(type,validEmail(email)?email:"",
    type==="recovery"?"وصلتي من زر الإيميل: الكود تعمّر هنا بوحدو. قاد كلمة سر جديدة وضغط تأكيد."
    :"وصلتي من زر «نسخ الكود» في الإيميل: الكود تعمّر في الخانات بوحدو. ضغط تأكيد باش تكمل.",
    code);
  const copied=await copyText(code);
  authMsg(copied
    ?"تنسخ الكود "+code+" بوحدو ✓ وتعمّر هنا — ضغط «تأكيد الكود» باش تكمل."
    :"الكود "+code+" تعمّر هنا ✓ إلا بغيتي تنسخو، كليكي على زر «انسخ الكود» من تحت.",
    "ok");
  vibrate([30,40,60]);
  return true;
}
/* restore the session on load + react to login/logout/confirmation links */
async function initAuth(){
  updateAuthUI();
  handleCodeParam();
  const hash=new URLSearchParams(location.hash.replace(/^#/,""));
  if(hash.get("error_description")){
    intendedView="auto";
    openAuth("login");
    authMsg("الرابط اللي ضغطتي عليه سالات الصلاحية ديالو. سجل الدخول، ولا طلب كود جديد من 6 أرقام في Gmail ديالك.");
    history.replaceState(null,"",location.pathname+location.search);
  }
  if(!sb)return;
  sb.auth.onAuthStateChange((event,session)=>{
    const was=currentUser;
    currentUser=session?session.user:null;
    if(currentUser&&(!was||was.id!==currentUser.id))loadAccountData();
    if(!currentUser&&was)clearAccountData();
    updateAuthUI();
    if((was&&was.id)!==(currentUser&&currentUser.id))refreshQrForAccount();
    if(currentUser&&!was&&!suppressAuthProceed&&$("auth").classList.contains("on")&&event!=="INITIAL_SESSION"){
      /* confirmation / recovery link landed with a live session */
      proceedAfterAuth("تأكد الإيميل ديالك ✓ مرحباً بيك في Star Fitness ★");
    }
    if(event==="PASSWORD_RECOVERY"){
      intendedView="auto";
      closeAuth();
      openModal(`<h3>قاد كلمة سر جديدة</h3>
        <p style="color:var(--mut)">وصلتي من رابط Gmail، يعني الإيميل ديالك تأكد. قاد كلمة سر جديدة ودخل بيها من هنا لقدام.</p>
        <div class="field"><label for="recPass">كلمة السر الجديدة (على الأقل 6)</label>
        <input id="recPass" type="password" dir="ltr" autocomplete="new-password" placeholder="••••••••"></div>
        <button class="btn" style="width:100%" onclick="saveRecoveryPassword()">حفظ كلمة السر ودخول ★</button>`);
    }
  });
  const {data}=await sb.auth.getSession();
  currentUser=data.session?data.session.user:null;
  if(currentUser)loadAccountData();
  updateAuthUI();
  refreshQrForAccount();
}

/* ================= member data lives in the account =================
   A member's program, lift log, body-weight log and class bookings are
   stored in their own Supabase account (user_metadata), so every login
   — any phone, any PC — opens exactly the same information they left,
   never a fresh demo member and never somebody else's. A copy is also
   kept on the device under that account's own key, so a change made
   offline is not lost: it syncs into the account when the connection
   returns, and whichever copy is newer wins. */
const ACCOUNT_DATA_KEY="sf_member_v1";
let accountDataAt=0,accountProgramAt=0,accountSeeded=false;
let accountSyncState="",accountSyncTimer=null,accountSyncInFlight=false,accountSyncQueued=false;
let lastAccountRefresh=0,lastProgramJSON="";
const accountCacheKey=uid=>"starfitness_account_"+uid+"_v1";
const cloneJSON=v=>{try{return JSON.parse(JSON.stringify(v))}catch(e){return v}};
function clampNum(v,min,max,fallback){const n=parseFloat(v);return Number.isFinite(n)?Math.min(max,Math.max(min,n)):fallback}
function clampInt(v,min,max,fallback){return Math.round(clampNum(v,min,max,fallback))}
function encodeProgram(program){
  const out={};
  DAYS.forEach(d=>{out[d.id]=((program&&program[d.id])||[]).map(e=>[e.name,e.sets,e.reps,e.kg||0,e.done?1:0])});
  return out;
}
function decodeProgram(raw){
  if(!raw||typeof raw!=="object")return null;
  const out=emptyWeek();
  DAYS.forEach(d=>{
    const list=Array.isArray(raw[d.id])?raw[d.id]:[];
    out[d.id]=list.filter(a=>Array.isArray(a)&&typeof a[0]==="string"&&a[0].trim())
      .map(a=>({name:String(a[0]).slice(0,80),sets:clampInt(a[1],1,20,4),reps:clampInt(a[2],1,200,10),kg:clampNum(a[3],0,500,0),done:!!a[4]}));
  });
  return out;
}
function encodeAccountData(){
  return{v:1,u:accountDataAt,p:accountProgramAt,seeded:accountSeeded?1:0,
    program:encodeProgram(accountMember.program),
    weights:accountMember.weights.map(w=>[w.exercise,w.kg,w.date]),
    body:accountMember.bodyWeights.map(w=>[w.kg,w.date]),
    bookings:accountMember.bookings.slice(),
    weightEx:typeof weightEx==="string"?weightEx:"Bench Press"};
}
function decodeAccountData(raw){
  if(!raw||typeof raw!=="object")return null;
  const program=decodeProgram(raw.program);
  if(!program)return null;
  const weights=(Array.isArray(raw.weights)?raw.weights:[])
    .filter(a=>Array.isArray(a)&&typeof a[0]==="string"&&a[0]&&parseFloat(a[1])>0&&Number.isFinite(+a[2]))
    .map(a=>({exercise:String(a[0]).slice(0,80),kg:clampNum(a[1],0.5,500,0),date:+a[2]}))
    .sort((a,b)=>a.date-b.date);
  const bodyWeights=(Array.isArray(raw.body)?raw.body:[])
    .filter(a=>Array.isArray(a)&&parseFloat(a[0])>0&&Number.isFinite(+a[1]))
    .map(a=>({kg:clampNum(a[0],20,400,0),date:+a[1]}))
    .sort((a,b)=>a.date-b.date);
  return{program,weights,bodyWeights,
    bookings:(Array.isArray(raw.bookings)?raw.bookings:[]).filter(x=>typeof x==="string").map(x=>x.slice(0,40)),
    weightEx:typeof raw.weightEx==="string"&&raw.weightEx?raw.weightEx.slice(0,80):"Bench Press",
    updatedAt:+raw.u||0,programAt:+raw.p||0,seeded:!!raw.seeded};
}
function applyAccountPayload(payload,uid){
  accountMember={id:"acct:"+uid,accountId:uid,
    name:authName()||(currentUser?currentUser.email.split("@")[0]:"العضو"),
    phone:(currentUser&&(currentUser.user_metadata||{}).phone)||"",
    program:payload.program,weights:payload.weights,bodyWeights:payload.bodyWeights,
    bookings:payload.bookings.slice()};
  accountDataAt=payload.updatedAt;accountProgramAt=payload.programAt;accountSeeded=payload.seeded;
  if(typeof weightEx!=="undefined")weightEx=payload.weightEx||weightEx;
  lastProgramJSON=JSON.stringify(accountMember.program);
}
function writeAccountCache(){
  if(!currentUser||!accountMember)return;
  try{localStorage.setItem(accountCacheKey(currentUser.id),JSON.stringify(encodeAccountData()))}catch(e){}
}
const bookingsFromClasses=name=>S.classes.filter(c=>c.booked.includes(name)).map(c=>c.id);
function isBooked(c){
  return !!c&&((accountMember&&accountMember.bookings.includes(c.id))||c.booked.includes(me().name));
}
/* First login ever for this account: if the phone is already enrolled
   to a membership the owner created, that membership's program and log
   become the account's own. Otherwise the account starts from the
   beginner template with empty logs — no invented progress, and the
   same starting point is written into the account straight away. */
function freshAccountPayload(){
  const idn=qrIdentity();
  const rec=idn.enrolled?S.members.find(x=>x.id===idn.i):null;
  if(rec)return{program:cloneJSON(rec.program),weights:cloneJSON(rec.weights),bodyWeights:[],
    bookings:bookingsFromClasses(rec.name),weightEx:"Bench Press",
    updatedAt:now(),programAt:now(),seeded:false};
  return{program:WEEK_TEMPLATES[TEMPLATE_KEYS[0]](),weights:[],bodyWeights:[],bookings:[],
    weightEx:"Bench Press",updatedAt:now(),programAt:now(),seeded:true};
}
function loadAccountData(){
  if(!currentUser){accountMember=null;return}
  if(accountMember&&accountMember.accountId===currentUser.id){adoptOwnerProgramQueue();return}
  const fromMeta=decodeAccountData((currentUser.user_metadata||{})[ACCOUNT_DATA_KEY]);
  let fromCache=null;
  try{fromCache=decodeAccountData(JSON.parse(localStorage.getItem(accountCacheKey(currentUser.id))))}catch(e){}
  let payload=null,push=false;
  if(fromMeta&&fromCache){payload=fromCache.updatedAt>fromMeta.updatedAt?fromCache:fromMeta;push=payload===fromCache}
  else if(fromMeta)payload=fromMeta;
  else if(fromCache){payload=fromCache;push=true}
  if(!payload){payload=freshAccountPayload();push=true}
  applyAccountPayload(payload,currentUser.id);
  writeAccountCache();
  adoptOwnerProgramQueue();
  setSyncState(push?"saving":"saved");
  if(push)scheduleAccountSync(600);
}
function clearAccountData(){
  accountMember=null;accountDataAt=0;accountProgramAt=0;accountSeeded=false;
  accountSyncState="";clearTimeout(accountSyncTimer);
}
/* The owner edits a member's program in the panel; the edit is queued
   under that membership and the member's account adopts it on their
   next login on this device, then carries it in the account itself. */
function queueOwnerProgram(m){
  try{localStorage.setItem("starfitness_owner_program_"+m.id,
    JSON.stringify({program:encodeProgram(m.program),updatedAt:now()}))}catch(e){}
}
function adoptOwnerProgramQueue(){
  if(!accountMember)return;
  const idn=qrIdentity();if(!idn.enrolled)return;
  let q=null;
  try{q=JSON.parse(localStorage.getItem("starfitness_owner_program_"+idn.i))}catch(e){}
  if(!q||!(q.updatedAt>accountProgramAt))return;
  const program=decodeProgram(q.program);if(!program)return;
  accountMember.program=program;
  accountProgramAt=q.updatedAt;accountDataAt=now();accountSeeded=false;
  lastProgramJSON=JSON.stringify(program);
  writeAccountCache();setSyncState("saving");scheduleAccountSync(600);
  if(document.querySelector("#view-member.on"))renderMember();
}
/* Enrolling this phone to a membership: an account that still holds
   only its starter template takes over that membership's program and
   log once. An account with real data of its own is never overwritten. */
function adoptEnrolledRecord(){
  if(!accountMember||!currentUser)return;
  const idn=qrIdentity();if(!idn.enrolled)return;
  const rec=S.members.find(x=>x.id===idn.i);
  if(rec&&accountSeeded){
    accountMember.program=cloneJSON(rec.program);
    accountMember.weights=cloneJSON(rec.weights);
    accountMember.bookings=bookingsFromClasses(rec.name);
    accountProgramAt=now();lastProgramJSON=JSON.stringify(accountMember.program);
  }
  adoptOwnerProgramQueue();
  markAccountDirty();
}
/* Keep the owner's local member record showing the member's latest
   logs, so the panel's progress view matches the account. */
function mirrorToEnrolledRecord(){
  if(!accountMember)return;
  const idn=qrIdentity();if(!idn.enrolled)return;
  const rec=S.members.find(x=>x.id===idn.i);if(!rec)return;
  rec.program=cloneJSON(accountMember.program);
  rec.weights=cloneJSON(accountMember.weights);
  rec.bodyWeights=cloneJSON(accountMember.bodyWeights);
  save();
}
function markAccountDirty(){
  if(!currentUser||!accountMember)return;
  accountDataAt=now();accountSeeded=false;
  const pj=JSON.stringify(accountMember.program);
  if(pj!==lastProgramJSON){accountProgramAt=accountDataAt;lastProgramJSON=pj}
  writeAccountCache();
  mirrorToEnrolledRecord();
  setSyncState("saving");
  scheduleAccountSync();
}
function scheduleAccountSync(delay){
  if(!currentUser||!accountMember)return;
  clearTimeout(accountSyncTimer);
  accountSyncTimer=setTimeout(syncAccountData,delay==null?900:delay);
}
async function syncAccountData(){
  if(!currentUser||!accountMember)return;
  if(!sb){setSyncState("local");return}
  if(accountSyncInFlight){accountSyncQueued=true;return}
  accountSyncInFlight=true;setSyncState("saving");
  const uid=currentUser.id,payload=encodeAccountData();
  try{
    const{data,error}=await sb.auth.updateUser({data:{[ACCOUNT_DATA_KEY]:payload}});
    if(error)throw error;
    if(data&&data.user&&currentUser&&currentUser.id===uid)currentUser=data.user;
    if(accountMember&&accountMember.accountId===uid)setSyncState("saved");
  }catch(e){
    if(accountMember&&accountMember.accountId===uid)setSyncState("local");
  }
  accountSyncInFlight=false;
  if(accountSyncQueued){accountSyncQueued=false;scheduleAccountSync(400)}
}
/* Another device may have saved newer data into the account while this
   session sat open: pull it in before showing the member space. */
async function refreshAccountData(){
  if(!sb||!currentUser||!accountMember)return;
  if(Date.now()-lastAccountRefresh<20000)return;
  lastAccountRefresh=Date.now();
  try{
    const{data,error}=await sb.auth.getUser();
    if(error||!data||!data.user||data.user.id!==currentUser.id)return;
    currentUser=data.user;
    const remote=decodeAccountData((data.user.user_metadata||{})[ACCOUNT_DATA_KEY]);
    if(remote&&remote.updatedAt>accountDataAt){
      applyAccountPayload(remote,currentUser.id);
      writeAccountCache();adoptOwnerProgramQueue();setSyncState("saved");
      if(document.querySelector("#view-member.on"))renderMember();
      else if(document.querySelector("#view-home.on"))renderHome();
    }else if(remote&&remote.updatedAt<accountDataAt){
      scheduleAccountSync(400);
    }
  }catch(e){}
}
function setSyncState(s){
  accountSyncState=s;
  const chip=$("syncChip");if(!chip)return;
  chip.className="chip "+s;
  chip.textContent=s==="saving"?"كنسجلو المعلومات في حسابك…"
    :s==="local"?"مسجلة في هاد الجهاز — غادي تتزامن مع حسابك ملي ترجع الإنترنت"
    :"المعلومات مسجلة في حسابك ✓";
}
addEventListener("online",()=>scheduleAccountSync(300));
document.addEventListener("visibilitychange",()=>{
  if(document.hidden&&(accountSyncState==="saving"||accountSyncState==="local"))scheduleAccountSync(0);
});

/* ================= navigation ================= */
const VIEWS=[["home","الرئيسية","★"],["member","فضاء العضو","★"],["door","الباب","★"],["owner","صاحب الصالة","★"],["ironverse","IRONVERSE","★"]];
/* One site, one login: what opens is decided by the signed-in account
   alone. A member account only ever gets home + member space; the owner
   panel and door open only for the account marked owner server-side.
   IRONVERSE is a public tab, open to everyone like the home page. */
let mode="member";
const allowedViews=()=>canOwner()?VIEWS:VIEWS.filter(v=>v[0]==="home"||v[0]==="member"||v[0]==="ironverse");
function renderNav(){
  const vs=allowedViews();
  $("topNav").innerHTML=vs.map(v=>`<button data-v="${v[0]}" onclick="go('${v[0]}')">${v[1]}</button>`).join("");
  $("bottomNav").innerHTML=vs.map(v=>`<button data-v="${v[0]}" onclick="go('${v[0]}')"><span class="ic">${v[2]}</span>${v[1]}</button>`).join("");
  document.body.dataset.mode=mode;
  const cur=document.querySelector(".view.on");
  if(cur)document.querySelectorAll("[data-v]").forEach(b=>b.classList.toggle("on",b.dataset.v===cur.id.replace("view-","")));
}
function enterSite(){
  if(!currentUser){intendedView="auto";openAuth("login");return} /* email + password: straight in, no code */
  go(isOwnerAccount()?"owner":"member");
}
function exitDemo(){
  demoMode=false;restoreRealData();closeModal();intendedView="auto";updateAuthUI();go("home");renderHome();
  toast("تسجلتي الخروج");
}
renderNav();
function go(v){
  if((v==="owner"||v==="door")&&hasAccess()&&!canOwner()){
    toast(OWNER_DENIED);vibrate([70,50,70]);v="member";
  }
  if(!allowedViews().some(x=>x[0]===v))v="home";
  if(v!=="home"&&v!=="ironverse"&&!hasAccess()){intendedView=v;openAuth("login");return}
  if(v!=="door"&&typeof stopCamera==="function")stopCamera();
  document.querySelectorAll(".view").forEach(el=>el.classList.toggle("on",el.id==="view-"+v));
  document.querySelectorAll("[data-v]").forEach(b=>b.classList.toggle("on",b.dataset.v===v));
  window.scrollTo({top:0,behavior:reduced?"auto":"smooth"});vibrate(10);
  if(v==="member"){renderMember();refreshAccountData()}if(v==="door")renderDoor();if(v==="owner")renderOwner();if(v==="home")renderHome();
  if(typeof ironOnView==="function")ironOnView(v);
  observeReveals();
}

/* ================= live-derived numbers + class dates ================= */
const checkinsToday=()=>{const d=new Date();return S.checkins.filter(c=>{const t=new Date(c.time);return t.getFullYear()===d.getFullYear()&&t.getMonth()===d.getMonth()&&t.getDate()===d.getDate()})};
const WEEKDAY_AR={"الأحد":0,"الاثنين":1,"الثلاثاء":2,"الأربعاء":3,"الخميس":4,"الجمعة":5,"السبت":6};
const classDays=c=>String(c.day).split(/\s+و/).map(x=>WEEKDAY_AR[x.trim()]).filter(n=>n!==undefined);
const weeklySessions=()=>S.classes.reduce((a,c)=>a+Math.max(1,classDays(c).length),0);
function nextClassDate(c){
  const days=classDays(c);if(!days.length)return null;
  const parts=String(c.time||"18:00").split(":").map(Number);
  const base=new Date();let best=null;
  for(let add=0;add<8;add++){
    const d=new Date(base.getFullYear(),base.getMonth(),base.getDate()+add,parts[0]||18,parts[1]||0);
    if(days.includes(d.getDay())&&d.getTime()>Date.now()-30*60000){best=d;break}
  }
  return best;
}
const nextClassText=c=>{const d=nextClassDate(c);return d?("الحصة الجاية: "+Object.keys(WEEKDAY_AR).find(k=>WEEKDAY_AR[k]===d.getDay())+" "+fmtD(d.getTime())+" مع "+c.time):(c.day+" · "+c.time)};
const spotsText=c=>{const left=Math.max(0,c.cap-c.booked.length);return left===0?"ما بقات حتى بلاصة":left===1?"باقية بلاصة وحدة من "+c.cap:left===2?"باقيين جوج بلايص من "+c.cap:"باقيين "+left+" بلايص من "+c.cap};
function bookFromHome(id){
  const c=S.classes.find(x=>x.id===id);if(!c)return;
  if(hasAccess()){go("member");if(!isBooked(c))setTimeout(()=>bookClass(id),60);return}
  pendingBooking=id;intendedView="member";
  openAuth("login");
  authMsg("سجل الدخول بحسابك، وغادي تتحجز ليك بلاصتك في "+c.name+" ("+nextClassText(c)+").","info");
}
/* ================= home ================= */
$("mq").innerHTML=["STAR FITNESS TWO ★","ELEVATE","BOXING","كونكيدو","CALISTHENICS","NO CARD — JUST QR","عين تاوجدات"].map(t=>`<span>${t}</span>`).join("");
const SPACES=[
 {img:"assets/images/photo-15.jpg",tag:"الماكينات",h:"الماكينات والأوزان",p:"بلاصة الحديد والماكينات للتمرين ديالك"},
 {img:"assets/images/photo-16.webp",tag:"Boxing",h:"حصص الملاكمة",p:"الصغار والكبار — الثلاثاء، الخميس والسبت، من 19:30 حتى 22:00"},
 {img:"assets/images/photo-17.jpg",tag:"كونكيدو",h:"حصص الكونكيدو",p:"الصغار والكبار — الاثنين، الأربعاء والجمعة، من 19:00 حتى 21:00"},
 {img:"assets/images/photo-18.jpg",tag:"Calisthenics",h:"فضاء الكاليستينيكس",p:"Pull-ups و Dips وتمرين كامل للجسم"}];
$("spaces").innerHTML=SPACES.map(s=>`<article class="space" style="background-image:url('${s.img}')"><img src="${s.img}" alt="${s.h}" loading="eager" decoding="async" onerror="this.onerror=null;this.src=\'assets/images/photo-19.jpg\'"><div class="cap"><span class="chip red">${s.tag}</span><h3>${s.h}</h3><p>${s.p}</p></div></article>`).join("");
document.querySelectorAll(".space").forEach(card=>{
  card.addEventListener("pointermove",e=>{if(reduced)return;const r=card.getBoundingClientRect();
    card.style.transform=`perspective(900px) rotateY(${((e.clientX-r.left)/r.width-.5)*-7}deg) rotateX(${((e.clientY-r.top)/r.height-.5)*7}deg)`});
  card.addEventListener("pointerleave",()=>card.style.transform="");
});
function countUp(el,target,suffix){
  if(reduced){el.textContent=target+suffix;return}
  const t0=performance.now();
  const step=t=>{const k=Math.min(1,(t-t0)/1600);el.textContent=Math.round(target*(1-Math.pow(1-k,3)))+suffix;if(k<1)requestAnimationFrame(step)};
  requestAnimationFrame(step);
}
function renderHome(){
  $("heroStats").innerHTML=`
    <div class="stat"><b>الملاكمة</b><span>الثلاثاء · الخميس · السبت — 19:30–22:00</span></div>
    <div class="stat"><b>الكونكيدو</b><span>الاثنين · الأربعاء · الجمعة — 19:00–21:00</span></div>
    <div class="stat"><b>Calisthenics</b><span>Pull-ups · Dips · تمرين كامل للجسم</span></div>
    <div class="stat"><b>عين تاوجدات</b><span>الموقع في Google Maps من أسفل الصفحة</span></div>`;
  document.querySelectorAll("[data-count]").forEach(el=>countUp(el,+el.dataset.count,""));
  const monthly=(S.prices.find(p=>p.hot)||S.prices[0]||{amount:250}).amount;
  $("priceCards").innerHTML=S.prices.map((p,i)=>{
    const is3=p.per.includes("3"),saving=is3?monthly*3-p.amount:0,img=["assets/images/photo-20.jpg","assets/images/photo-21.jpg","assets/images/photo-22.jpg"][i%3];
    return `<div class="price reveal in ${p.hot?"hot":""}">${p.hot?'<span class="badge-hot">ثمن تجريبي ★</span>':""}
    <h3 style="margin:0 0 10px">${esc(p.name)}</h3>
    <div class="amt-row"><span class="amt num">${p.amount}</span><b>درهم</b><span style="color:var(--mut)">${esc(p.per.replace("/ شهر","في الشهر").replace("/ 3 شهور","ديال 3 شهور"))}</span></div>
    ${is3?`<p class="cash-note" style="margin:10px 0 0">يعني ${Math.round(p.amount/3)} درهم في الشهر بالثمن التجريبي.</p>`:""}
    <ul>${p.feats.map(f=>`<li>${esc(f)}</li>`).join("")}</ul>
    <img class="plan-img" src="${img}" alt="${esc(p.name)}" loading="lazy" decoding="async" onerror="this.onerror=null;this.src='assets/images/photo-23.jpg'"></div>`}).join("");
  $("homeClasses").innerHTML=S.classes.map(c=>{
    const left=Math.max(0,c.cap-c.booked.length),mine=hasAccess()&&isBooked(c);
    return `<div class="row-item"><div class="avatar"><span class="glove" aria-hidden="true">★</span></div>
    <div class="grow"><b>${esc(c.name)}</b><span>${esc(c.day)}<br>${esc(nextClassText(c))}${c.end?" — حتى "+esc(c.end):""}</span></div>
    ${mine?'<span class="chip green">محجوزة ليك ✓</span>':left?`<button class="btn sm" onclick="bookFromHome('${c.id}')">احجز بلاصتي</button>`:'<span class="chip red">عمرات</span>'}
    </div>`}).join("");
  $("homeTips").innerHTML=S.tips.slice(0,3).map(t=>`<div class="tip"><b>${esc(t.title)}</b> — ${esc(t.body)}</div>`).join("");
}
let io;
function observeReveals(){
  if(io)io.disconnect();
  io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:0,rootMargin:"160px 0px"});
  setTimeout(()=>document.querySelectorAll(".reveal").forEach(el=>el.classList.add("in")),2600);
  document.querySelectorAll(".reveal:not(.in)").forEach(el=>io.observe(el));
}
addEventListener("scroll",()=>{
  const img=$("heroImg");if(img&&!reduced&&scrollY<innerHeight)img.style.transform=`translateY(${scrollY*.28}px) scale(1.06)`;
},{passive:true});

/* ================= QR (real, scannable, rotating with the clock) =================
   The member QR is a genuine QR code (qrcode-generator, inlined below) carrying
   only an identity claim: member id + name + the current 30-second
   time window (…:00–:30, :30–:00). It is signed with that member's
   own secret — generated per member on the owner's device, handed to
   the member once as an enrolment code, and stored only on the two
   phones. No signing material ships in this page, so reading the
   source does not let anyone mint a code, and one scanned QR reveals
   nothing that can produce the next window's code. The payload holds
   NO expiry or frozen status: the door looks the id up in its own
   member list, verifies the signature with that record's secret, and
   judges membership from the record alone. Unknown id or bad
   signature = refused. The window comes from the clock, not from a
   counter that starts when the page opens, so the code keeps
   changing while the member is outside the site and a screenshot is
   stale within a minute. The door camera decodes it with the native
   BarcodeDetector when available, else the inlined jsQR. */
const QR_PERIOD=30000;
let curWindow=-1;
const fmtClock=t=>new Date(t).toLocaleTimeString("fr-FR",{hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:false});
const qrWindow=()=>Math.floor(Date.now()/QR_PERIOD);
function genQrSecret(){
  const bytes=new Uint8Array(15);
  (window.crypto||{}).getRandomValues?crypto.getRandomValues(bytes)
    :bytes.forEach((_,i)=>bytes[i]=Math.floor(Math.random()*256));
  return [...bytes].map(b=>b.toString(16).padStart(2,"0")).join("");
}
/* Signature over the payload body: HMAC-SHA-256 (WebCrypto), keyed by
   the member's own secret, truncated to 128 bits. A real MAC, so one
   photographed code reveals nothing that can sign a later window.
   Returns null where WebCrypto is unavailable (insecure context);
   such a code is never drawn and never accepted. */
const hmacKeys={};
async function qrSig(body,secret,prefix){
  if(!secret||!window.crypto||!crypto.subtle)return null;
  try{
    if(!hmacKeys[secret])
      hmacKeys[secret]=await crypto.subtle.importKey("raw",
        new TextEncoder().encode(secret),{name:"HMAC",hash:"SHA-256"},false,["sign"]);
    const mac=await crypto.subtle.sign("HMAC",hmacKeys[secret],
      new TextEncoder().encode((prefix||"SF1.")+body));
    return [...new Uint8Array(mac)].map(b=>b.toString(16).padStart(2,"0")).join("").slice(0,32);
  }catch(e){return null}
}
function genMemberId(){
  let id;
  do{id=Math.random().toString(36).slice(2,9)}
  while(typeof S!=="undefined"&&S&&Array.isArray(S.members)&&S.members.some(m=>m.id===id));
  return id;
}
function genUniqueQrSecret(){
  let secret;
  do{secret=genQrSecret()}
  while(typeof S!=="undefined"&&S&&Array.isArray(S.members)&&S.members.some(m=>m.qrSecret===secret));
  return secret;
}
const b64uEncode=str=>{
  const bytes=new TextEncoder().encode(str);let bin="";
  bytes.forEach(b=>bin+=String.fromCharCode(b));
  return btoa(bin).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");
};
const b64uDecode=body=>{
  const bin=atob(body.replace(/-/g,"+").replace(/_/g,"/"));
  const bytes=Uint8Array.from(bin,ch=>ch.charCodeAt(0));
  return new TextDecoder().decode(bytes);
};
/* Which member this phone's QR speaks for. The enrolment identity
   (member id + secret, issued by the owner) is bound to the account
   that entered the enrolment code: the QR is drawn ONLY while that
   same account is signed in. Another account on the same phone, or
   nobody signed in, never sees the previous person's QR — and before
   enrolment there is no fallback identity at all, so two members can
   never be shown the same (wrong) code. A legacy enrolment stored
   before account binding existed must be re-entered once while
   signed in, so ownership is proven rather than assumed. */
const QR_IDENTITY_KEY="starfitness_qr_identity_v1";
function storedQrIdentity(){
  try{
    const idn=JSON.parse(localStorage.getItem(QR_IDENTITY_KEY));
    if(idn&&idn.i&&idn.s&&idn.n)return idn;
  }catch(e){}
  return null;
}
function qrIdentity(){
  const idn=storedQrIdentity();
  if(!idn)return{enrolled:false};
  if(currentUser&&idn.a&&idn.a===currentUser.id)return Object.assign({},idn,{enrolled:true});
  return{enrolled:false,locked:!!idn.a,legacy:!idn.a};
}
const isEnrolled=()=>!!qrIdentity().enrolled;
function enrollCodeFor(m){
  return "SF-ENROLL."+b64uEncode(JSON.stringify({i:m.id,n:m.name,s:m.qrSecret}));
}
function enrollQr(){
  if(!currentUser){toast("سجل الدخول بحسابك أولاً، من بعد دخل كود الربط");vibrate([70,50,70]);return}
  const input=$("enrollInput"),code=(input?input.value:"").trim();
  const m=code.match(/^SF-ENROLL\.([A-Za-z0-9_-]+)$/);
  let idn=null;
  if(m){try{idn=JSON.parse(b64uDecode(m[1]))}catch(e){}}
  if(!idn||typeof idn.i!=="string"||!idn.i||idn.i.length>32
     ||typeof idn.n!=="string"||!idn.n||idn.n.length>80
     ||typeof idn.s!=="string"||!/^[0-9a-f]{24,64}$/i.test(idn.s)){
    toast("هاد كود الربط ما صحيحش — تأكد منو وعاود");vibrate([70,50,70]);return;
  }
  try{localStorage.setItem(QR_IDENTITY_KEY,JSON.stringify({i:idn.i,n:idn.n,s:idn.s,a:currentUser.id,enrolled:true}))}catch(e){}
  adoptEnrolledRecord();
  curWindow=-1;renderMember();vibrate([40,50,90]);
  toast("تربط هاد التلفون بعضوية "+idn.n+" — QR ديالك ولى يتسكاني في الباب ✓");
}
function unlinkQr(){
  try{localStorage.removeItem(QR_IDENTITY_KEY)}catch(e){}
  curWindow=-1;renderMember();vibrate(25);
  toast("تحيد ربط هاد التلفون بالعضوية");
}
/* Account changed (login, logout, session restore): the QR on screen
   must follow the account immediately, never lag behind it. */
function refreshQrForAccount(){
  curWindow=-1;
  if(document.querySelector("#view-member.on"))renderMember();
  else drawQR();
}
function renderQrEnroll(){
  const box=$("qrEnroll");if(!box)return;
  const idn=qrIdentity();
  const form=`<div class="row">
        <input id="enrollInput" placeholder="SF-ENROLL.…" autocomplete="off" aria-label="كود الربط">
        <button type="button" class="btn sm" onclick="enrollQr()">ربط التلفون</button>
      </div>`;
  if(idn.enrolled){
    box.innerHTML=`<p><span class="chip green">هاد التلفون مربوط بعضوية ${esc(idn.n)} ✓</span></p>
      <p>كود QR اللي فوق هو ديالك نتا بوحدك، مربوط بحسابك <bdi dir="ltr">${esc(currentUser?currentUser.email:"")}</bdi> وكيتبدل كل 30 ثانية. إلا دخل شي واحد آخر بحسابو من نفس التلفون، ما غاديش يبان ليه QR ديالك. ما تشاركش كود الربط ديالك مع حتى واحد.</p>
      <button type="button" class="mini-btn danger" onclick="unlinkQr()">حيد الربط من هاد التلفون</button>`;
  }else if(idn.locked){
    box.innerHTML=`<p><b style="color:#fff">هاد التلفون مربوط بعضوية حساب آخر</b><br>
      QR ديال داك الحساب ما كيبانش ليك. إلا عندك عضوية ديالك، دخل كود الربط اللي عطاك صاحب الصالة وغادي يتربط هاد التلفون بحسابك نتا:</p>`+form;
  }else if(idn.legacy){
    box.innerHTML=`<p><b style="color:#fff">عاود أكد ربط عضويتك مرة وحدة</b><br>
      الربط القديم ما كانش مربوط بالحساب. عاود دخل كود الربط ديالك ونتا داخل بحسابك، باش QR يبقى ديالك نتا بوحدك وما يبان حتى لواحد آخر:</p>`+form;
  }else{
    box.innerHTML=`<p><b style="color:#fff">ربط هاد التلفون بعضويتك</b><br>
      صاحب الصالة غادي يعطيك «كود الربط» مرة وحدة. دخلو هنا باش يبان QR ديالك نتا ويتعرف عليه في باب الصالة. قبل الربط ما كيبان حتى QR، باش حتى واحد ما ياخد QR ديال غيرو:</p>`+form;
  }
}
async function memberQrText(w){
  const idn=qrIdentity();
  if(!idn.enrolled)return null; /* no enrolment for this account = no QR */
  const p={i:idn.i,n:String(idn.n).slice(0,48),w:w};
  const body=b64uEncode(JSON.stringify(p));
  const sig=await qrSig(body,idn.s);
  return sig?"SF1."+body+"."+sig:null;
}
/* Parse a decoded QR string and check its freshness. The signature is
   verified by the door against the member record's secret, the only
   place that secret exists besides the member's phone. Returns
   {p,body,sig} or {error:"foreign"|"bad"|"stale"|"future"}. The
   previous window is accepted too, so a code shown at :29 still
   scans at :31; anything older is a screenshot and is refused. */
function parseQrText(text){
  const t=String(text||"").trim();
  const m=t.match(/^SF1\.([A-Za-z0-9_-]+)\.([0-9a-f]{32})$/);
  if(!m)return{error:t.startsWith("SF1.")?"bad":"foreign"};
  let p;try{p=JSON.parse(b64uDecode(m[1]))}catch(e){return{error:"bad"}}
  if(!p||typeof p.i!=="string"||!p.i||typeof p.n!=="string"||!p.n||!Number.isFinite(p.w))return{error:"bad"};
  const diff=qrWindow()-p.w;
  if(diff>1)return{error:"stale",p};
  if(diff<-1)return{error:"future",p};
  return{p,body:m[1],sig:m[2]};
}
let drawQrSeq=0;
async function drawQR(){
  const c=$("qrCanvas");if(!c)return;const x=c.getContext("2d");
  const seq=++drawQrSeq,w=qrWindow();
  curWindow=w;
  const idn=qrIdentity();
  const text=typeof qrcode==="function"?await memberQrText(w):null;
  if(seq!==drawQrSeq)return; /* a newer draw superseded this one */
  const nowIdn=qrIdentity();
  if(nowIdn.enrolled!==idn.enrolled||nowIdn.i!==idn.i){drawQR();return} /* account changed mid-draw */
  x.fillStyle="#fff";x.fillRect(0,0,c.width,c.height);
  if(!text){
    c.setAttribute("aria-label",idn.enrolled?"QR ما تحملش":"QR ما مربوطش بعد — دخل كود الربط");
    x.strokeStyle="#d8d8de";x.lineWidth=4;x.setLineDash([16,12]);
    x.strokeRect(46,46,c.width-92,c.height-92);x.setLineDash([]);
    x.textAlign="center";x.textBaseline="middle";
    const lines=idn.enrolled?["QR ما تحملش","عاود حل الصفحة"]
      :["QR ما مربوطش بعد","دخل كود الربط ديالك لتحت","باش يبان QR ديالك نتا"];
    lines.forEach((line,i)=>{
      x.fillStyle=i===0?"#0a0a0a":"#55555e";
      x.font=(i===0?"900 40px":"700 29px")+" Cairo";
      x.fillText(line,c.width/2,c.height/2+(i-(lines.length-1)/2)*58);
    });
    return;
  }
  c.setAttribute("aria-label","QR الدخول ديال "+idn.n);
  const qr=qrcode(0,"M");
  qr.addData(text);
  qr.make();
  const n=qr.getModuleCount(),quiet=4;
  const cell=Math.floor(c.width/(n+quiet*2));
  const off=Math.floor((c.width-cell*(n+quiet*2))/2)+quiet*cell;
  x.fillStyle="#0a0a0a";
  for(let r=0;r<n;r++)for(let col=0;col<n;col++)
    if(qr.isDark(r,col))x.fillRect(off+col*cell,off+r*cell,cell,cell);
}
function tickQR(){
  const t=Date.now(),w=Math.floor(t/QR_PERIOD),remain=QR_PERIOD-(t%QR_PERIOD),secs=Math.ceil(remain/1000);
  const clock=$("qrClock");if(clock)clock.textContent=fmtClock(t);
  const from=$("qrFrom");if(from)from.textContent=fmtClock(w*QR_PERIOD);
  const until=$("qrUntil");if(until)until.textContent=fmtClock((w+1)*QR_PERIOD);
  const bar=$("qrBar");if(bar){bar.style.width=(remain/QR_PERIOD*100)+"%";bar.classList.toggle("urgent",secs<=5)}
  const cnt=$("qrCount");if(cnt)cnt.textContent=secs;
  const cntTop=$("qrCountTop");if(cntTop)cntTop.textContent=secs;
  if(w!==curWindow){
    drawQR();
    const c=$("qrCanvas");
    if(c&&!reduced){c.classList.remove("qr-flash");void c.offsetWidth;c.classList.add("qr-flash")}
  }
}
setInterval(tickQR,200);
tickQR();
/* Coming back to the tab / unlocking the phone: jump straight to the current code. */
document.addEventListener("visibilitychange",()=>{if(!document.hidden)tickQR()});
addEventListener("focus",tickQR);

/* ================= member ================= */
let memberDay=todayId();
let weightEx="Bench Press";
function weekStripHTML(m,selected,handler){
  return DAYS.map(d=>{
    const n=dayEx(m,d.id).length;
    const locked=handler==="setMemberDay"&&!markState(d.id).allowed;
    return `<button type="button" role="tab" aria-selected="${selected===d.id}"
      class="day-btn ${selected===d.id?"on":""} ${d.id===todayId()?"today":""} ${n?"":"rest"} ${locked?"locked":""}"
      onclick="${handler}('${d.id}')" aria-label="${d.en} ${d.ar}${locked?" — التعليم على التمارين مقفل":""}"${locked?` title="${markLockMsg(d.id)}"`:""}>
      <span class="en">${d.short}</span><span class="ar">${d.ar}</span>
      <span class="cnt">${n?n+" تمارين":"راحة"}</span></button>`;
  }).join("");
}
function setMemberDay(day){memberDay=day;renderMyProgram();vibrate(10)}
function renderMyProgram(){
  const m=me(),d=dayOf(memberDay),list=dayEx(m,memberDay);
  $("readyBtns").innerHTML=TEMPLATE_KEYS.map((k,i)=>`<button class="mini-btn" onclick="applyMyTemplate(${i})">برنامج ${esc(k)}</button>`).join("");
  $("memberWeek").innerHTML=weekStripHTML(m,memberDay,"setMemberDay");
  const done=list.filter(e=>e.done).length;
  const ms=markState(memberDay);
  $("myProgram").innerHTML=`
    <div class="day-head"><b><bdi>${d.en}</bdi> — ${d.ar}</b>
      ${memberDay===todayId()?'<span class="chip red">اليوم</span>':""}
      ${ms.kind==="grace"?'<span class="chip green">البارح — التعليم مفتوح حتى <span class="num">4:00</span> ديال الصباح</span>':""}
      ${!ms.allowed?'<span class="chip amber">التعليم مقفل</span>':""}
      ${list.length?`<span class="chip ${done===list.length?"green":""}">ساليتي <span class="num">${done}/${list.length}</span></span>`:'<span class="chip">نهار راحة</span>'}
    </div>
    ${!ms.allowed?`<p class="day-lock-note" role="status"><span aria-hidden="true">🔒</span><span>${markLockMsg(memberDay)}</span></p>`
      :ms.kind==="grace"?`<p class="day-lock-note grace" role="status"><span aria-hidden="true">⏰</span><span>هادو تمارين البارح — تقدر تعلّم عليهم حتى <span class="num">4:00</span> ديال الصباح، ومن بعد كيتقفل التعليم.</span></p>`:""}
    ${list.length?list.map((e,i)=>{
      const last=lastWeight(m,e.name);
      return `<div class="ex-item ${e.done?"done":""} ${ms.allowed?"":"locked"}">
        <button class="tick" onclick="toggleEx(${i})" ${ms.allowed?"":"disabled"} aria-label="${ms.allowed?"ساليت "+esc(e.name):"التعليم مقفل — "+markLockMsg(memberDay)}" title="${ms.allowed?"علّم بلي ساليتي هاد التمرين":markLockMsg(memberDay)}">✓</button>
        <div class="grow"><b><bdi>${esc(e.name)}</bdi></b>
          <span class="ex-meta">
            <span class="chip"><span class="num">${e.sets}</span> مجموعات</span>
            <span class="chip"><span class="num">${e.reps}</span> تكرارات</span>
            ${e.kg?`<span class="chip amber">الهدف <span class="num">${e.kg} kg</span></span>`:""}
            ${last?`<span class="chip green">آخر وزن <span class="num">${last.kg} kg</span></span>`:""}
          </span></div>
        <button class="del" onclick="delEx(${i})" aria-label="حذف ${esc(e.name)}">✕</button>
        <div class="ex-weight">
          <input id="qw-${i}" type="number" min="1" max="500" step="0.5" inputmode="decimal" ${ms.allowed?"":"disabled"}
            placeholder="${ms.allowed?"الوزن اللي هزيتي اليوم بالكيلو":"تسجيل الوزن مقفل لهاد النهار"}" aria-label="وزن ${esc(e.name)} بالكيلو"
            onkeydown="if(event.key==='Enter'){event.preventDefault();quickLogWeight(${i})}">
          <button type="button" class="btn sm ghost" onclick="quickLogWeight(${i})" ${ms.allowed?"":"disabled"}>سجل الوزن</button>
        </div>
      </div>`}).join("")
    :`<div class="rest-box"><b>نهار راحة </b>العضلة كتكبر في الراحة. إلا بغيتي تترينا، زيد تمرين من تحت.</div>`}`;
}
function renderMember(){
  const m=me();
  /* The QR card speaks for the enrolled membership of THIS account.
     Its days/expiry come from that member's own record when it is on
     this device; otherwise the door is the authority and the card
     says so, instead of showing another member's subscription. */
  const idn=qrIdentity();
  const rec=idn.enrolled?S.members.find(x=>x.id===idn.i):null;
  const d=rec?daysLeft(rec):0;
  $("memberName").textContent=(idn.enrolled?idn.n:(authName()||"العضو")).split(" ")[0];
  $("memberAccount").innerHTML=currentUser
    ?`<span class="chip green">الحساب: <bdi dir="ltr">${esc(currentUser.email)}</bdi> · الإيميل مؤكد ✓</span>
      <span class="chip saved" id="syncChip">المعلومات مسجلة في حسابك ✓</span>
      <button type="button" class="change-pass-btn" onclick="openChangePassword()">بدل كلمة السر</button>`
    :"";
  if(currentUser)setSyncState(accountSyncState||"saved");
  $("daysLeft").textContent=rec?Math.max(0,d):"—";
  const daysLabel=$("daysLabel");
  if(daysLabel)daysLabel.textContent=rec?"نهار باقي":idn.enrolled?"QR مربوط ✓":"ما مربوطش";
  $("expiryLine").innerHTML=rec
    ?`كيسالي في <b class="num">${fmtD(rec.expiry)}</b>`
    :idn.enrolled?"الاشتراك كيتأكد في باب الصالة ملي يتسكاني QR ديالك."
    :"ملي تربط تلفونك بعضويتك، غادي يبان هنا QR ديالك نتا بوحدك.";
  const st=$("subStatus");
  if(rec&&rec.frozen){st.textContent="الاشتراك مجمد ";st.className="chip amber"}
  else if(rec&&d>0){st.textContent="الاشتراك خدام ✓";st.className="chip green"}
  else if(rec){st.textContent="سالي الاشتراك — مرحباً بيك تجدد في الصالة";st.className="chip red"}
  else if(idn.enrolled){st.textContent="QR ديال "+idn.n+" — مربوط بهاد الحساب ✓";st.className="chip green"}
  else{st.textContent="خاصك تربط تلفونك بعضويتك باش يبان QR ديالك";st.className="chip amber"}
  $("daysRing").style.strokeDashoffset=rec?327*(1-Math.min(1,Math.max(0,d)/30)):327;
  $("daysRing").style.stroke=!rec?"#3a3a40":d<=5?"#f0c800":"#f0c800";
  drawQR();
  renderQrEnroll();
  renderMyProgram();
  renderWeights();
  renderBodyWeights();
  $("bookClasses").innerHTML=S.classes.map(c=>{
    const booked=isBooked(c),full=c.booked.length>=c.cap&&!booked;
    return `<div class="row-item"><div class="avatar"><span class="glove" aria-hidden="true">★</span></div>
      <div class="grow"><b>${esc(c.name)}</b><span>${esc(c.day)}<br>${esc(nextClassText(c))}${c.end?" — حتى "+esc(c.end):""}</span></div>
      ${booked?`<button class="btn sm green" onclick="bookClass('${c.id}')">محجوزة ✓ — إلغاء</button>`
              :full?'<span class="chip red">عمرات</span>'
              :`<button class="btn sm" onclick="bookClass('${c.id}')">احجز بلاصتي</button>`}</div>`}).join("");
  $("memberTips").innerHTML=S.tips.map(t=>`<div class="tip"><b>${esc(t.title)}</b> — ${esc(t.body)}</div>`).join("");
}
function setWeightExercise(name){
  weightEx=name;renderWeights();vibrate(10);
  try{writeAccountCache();scheduleAccountSync(1200)}catch(e){}
}
/* One movable progress chart for both logs. Every point carries its
   own number (150kg) and its date, points keep a fixed spacing however
   many records pile up over months, and the chart pans sideways —
   drag it, scroll it, or use the arrows. It opens on the latest point. */
const fmtKg=kg=>String(Math.round(kg*10)/10).replace(/\.0$/,"");
const fmtShortD=t=>{const d=new Date(t);
  return String(d.getDate()).padStart(2,"0")+"/"+String(d.getMonth()+1).padStart(2,"0")+"/"+String(d.getFullYear()).slice(2)};
function progressChartHTML(points,label){
  const SLOT=78,PAD=46,H=198,TOP=36,BOT=44;
  const W=Math.max(340,PAD*2+Math.max(0,points.length-1)*SLOT);
  const kgs=points.map(p=>p.kg);
  let max=Math.max(...kgs),min=Math.min(...kgs);
  const span=Math.max(5,max-min);max+=span*.2+1;min-=span*.2+1;
  const X=i=>points.length===1?W/2:PAD+i*SLOT;
  const Y=kg=>TOP+(max-kg)/(max-min)*(H-TOP-BOT);
  const pts=points.map((p,i)=>X(i)+","+Y(p.kg)).join(" ");
  const base=H-BOT;
  return `<div class="chart-wrap">
    <div class="chart-scroll" tabindex="0" role="img" aria-label="${esc(label)} — اسحب الرسم يميناً ويساراً باش تشوف التسجيلات كاملين">
    <svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" style="direction:ltr" aria-hidden="true">
    ${[0.25,0.55,0.85].map(f=>`<line x1="14" x2="${W-14}" y1="${TOP+f*(H-TOP-BOT)}" y2="${TOP+f*(H-TOP-BOT)}" stroke="rgba(255,255,255,.07)" stroke-width="1"/>`).join("")}
    <line x1="14" x2="${W-14}" y1="${base}" y2="${base}" stroke="rgba(255,255,255,.22)" stroke-width="1.5"/>
    ${points.length>1?`<polygon points="${X(0)},${base} ${pts} ${X(points.length-1)},${base}" fill="rgba(240,200,0,.15)"/>
    <polyline points="${pts}" fill="none" stroke="#ffd91a" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>`:""}
    ${points.map((p,i)=>{
      const x=X(i),y=Y(p.kg),above=y>58,lastP=i===points.length-1;
      return `<line x1="${x}" x2="${x}" y1="${y+8}" y2="${base}" stroke="rgba(255,255,255,.13)" stroke-dasharray="3 4"/>
      <circle cx="${x}" cy="${y}" r="${lastP?6.5:5}" fill="${lastP?"#ffd91a":"#fff"}" stroke="#f0c800" stroke-width="3"><title>${fmtKg(p.kg)}kg — ${fmtD(p.date)}</title></circle>
      <text class="chart-point-label" x="${x}" y="${above?y-15:y+27}" fill="${lastP?"#ffd91a":"#fff"}" font-weight="900" font-size="16" text-anchor="middle">${fmtKg(p.kg)}kg</text>
      <text x="${x}" y="${H-15}" fill="#a7a7b0" font-weight="800" font-size="11.5" text-anchor="middle">${fmtShortD(p.date)}</text>`;
    }).join("")}
    </svg></div>
    <div class="chart-nav">
      <button type="button" onclick="scrollChart(this,-1)" aria-label="رجع للتسجيلات القدام">‹</button>
      <span><span class="num">${points.length}</span> تسجيلات · اسحب الرسم يميناً ويساراً باش تتحرك بيناتهم</span>
      <button type="button" onclick="scrollChart(this,1)" aria-label="تقدم للتسجيلات الجداد">›</button>
    </div></div>`;
}
function bindChartScroll(root){
  if(!root)return;
  root.querySelectorAll(".chart-scroll").forEach(sc=>{
    requestAnimationFrame(()=>{sc.scrollLeft=sc.scrollWidth});
    let down=false,startX=0,startL=0;
    sc.addEventListener("pointerdown",e=>{
      if(e.pointerType==="touch")return; /* touch scrolls natively */
      down=true;startX=e.clientX;startL=sc.scrollLeft;
      try{sc.setPointerCapture(e.pointerId)}catch(err){}
    });
    sc.addEventListener("pointermove",e=>{if(down)sc.scrollLeft=startL-(e.clientX-startX)});
    ["pointerup","pointercancel"].forEach(ev=>sc.addEventListener(ev,()=>{down=false}));
  });
}
function scrollChart(btn,dir){
  const wrap=btn.closest(".chart-wrap"),sc=wrap&&wrap.querySelector(".chart-scroll");
  if(!sc)return;
  sc.scrollBy({left:dir*Math.max(220,sc.clientWidth*.8),behavior:reduced?"auto":"smooth"});
  vibrate(10);
}
function renderWeights(){
  const m=me(),names=exerciseNames(m);
  if(!names.includes(weightEx))weightEx=names[0]||"Bench Press";
  $("wExercise").innerHTML=names.map(n=>`<option value="${esc(n)}" ${n===weightEx?"selected":""}>${esc(n)}</option>`).join("");
  const w=weightsFor(m,weightEx);
  if(!w.length){
    $("weightChart").innerHTML=`<div class="rest-box"><b>ما كاين حتى وزن مسجل</b>سجل أول وزن ديالك في <bdi>${esc(weightEx)}</bdi> وغادي يبدا الرسم ديال التطور من هنا.</div>`;
    $("weightHistory").innerHTML="";return;
  }
  const best=Math.max(...w.map(p=>p.kg)),first=w[0].kg,last=w[w.length-1].kg,diff=last-first;
  $("weightChart").innerHTML=progressChartHTML(w,"رسم تطور وزن "+weightEx)+`
    <div class="w-stats">
      <div class="w-stat"><b class="num">${fmtKg(first)} kg</b><span>أول وزن</span></div>
      <div class="w-stat"><b class="num">${fmtKg(last)} kg</b><span>آخر وزن</span></div>
      <div class="w-stat"><b class="num" style="color:#ffe27a">${fmtKg(best)} kg</b><span>أحسن وزن ★</span></div>
    </div>
    <p style="color:var(--mut);margin:4px 0 0">${diff>0?`زدتي <b class="num" style="color:#5eeaa0">+${diff.toFixed(1)} kg</b> ديال القوة في <bdi>${esc(weightEx)}</bdi> من أول تسجيل ★`:diff<0?`نقصتي <b class="num">${diff.toFixed(1)} kg</b> على أول تسجيل — راجع النوم والأكل والبرنامج.`:`نفس الوزن ديال أول تسجيل — زيد شوية في الحصة الجاية.`}</p>`;
  bindChartScroll($("weightChart"));
  $("weightHistory").innerHTML=`<h4 style="margin:16px 0 10px">تاريخ الأوزان — <bdi>${esc(weightEx)}</bdi></h4>`+
    w.slice().reverse().slice(0,8).map(p=>{
      const idx=m.weights.indexOf(p);
      return `<div class="row-item"><div class="grow"><b class="num">${fmtKg(p.kg)} kg</b><span><span class="num">${fmtD(p.date)}</span> · <span class="num">${fmtT(p.date)}</span></span></div>
        ${p.kg===best?'<span class="chip amber">الأحسن ★</span>':""}
        <button class="del" onclick="delWeight(${idx})" aria-label="حذف هاد التسجيل">✕</button></div>`;
    }).join("")+
    (w.length>8?`<p style="color:var(--mut);font-size:13px;margin:8px 0 0">كيبانو آخر <span class="num">8</span> تسجيلات هنا، والتسجيلات كاملين (<span class="num">${w.length}</span>) كاينين في الرسم — اسحبو باش ترجع للقدام.</p>`:"");
}
function renderBodyWeights(){
  const m=me();
  if(!Array.isArray(m.bodyWeights))m.bodyWeights=[];
  const w=m.bodyWeights.slice().sort((a,b)=>a.date-b.date);
  if(!w.length){
    $("bodyWeightChart").innerHTML=`<div class="rest-box"><b>ما كاين حتى وزن جسم مسجل</b>سجل وزن جسمك اليوم من تحت، وكل مرة عاود سجلو غادي يبان التطور ديالك هنا بالتاريخ.</div>`;
    $("bodyWeightHistory").innerHTML="";return;
  }
  const first=w[0].kg,last=w[w.length-1].kg,diff=last-first;
  $("bodyWeightChart").innerHTML=progressChartHTML(w,"رسم تطور وزن الجسم")+`
    <div class="w-stats">
      <div class="w-stat"><b class="num">${fmtKg(first)} kg</b><span>أول تسجيل</span></div>
      <div class="w-stat"><b class="num">${fmtKg(last)} kg</b><span>وزنك دابا</span></div>
      <div class="w-stat"><b class="num" style="color:#ffe27a">${diff>0?"+":""}${diff.toFixed(1)} kg</b><span>التبديل من الأول</span></div>
    </div>
    <p style="color:var(--mut);margin:4px 0 0">${diff>0?`زدتي <b class="num">+${diff.toFixed(1)} kg</b> من أول تسجيل في <span class="num">${fmtD(w[0].date)}</span>.`:diff<0?`نقصتي <b class="num">${Math.abs(diff).toFixed(1)} kg</b> من أول تسجيل في <span class="num">${fmtD(w[0].date)}</span>.`:`نفس الوزن ديال أول تسجيل في <span class="num">${fmtD(w[0].date)}</span> — الوزن ثابت.`}</p>`;
  bindChartScroll($("bodyWeightChart"));
  $("bodyWeightHistory").innerHTML=`<h4 style="margin:16px 0 10px">تاريخ وزن الجسم</h4>`+
    w.slice().reverse().slice(0,8).map(p=>{
      const idx=m.bodyWeights.indexOf(p);
      return `<div class="row-item"><div class="grow"><b class="num">${fmtKg(p.kg)} kg</b><span><span class="num">${fmtD(p.date)}</span> · <span class="num">${fmtT(p.date)}</span></span></div>
        <button class="del" onclick="delBodyWeight(${idx})" aria-label="حذف هاد التسجيل">✕</button></div>`;
    }).join("")+
    (w.length>8?`<p style="color:var(--mut);font-size:13px;margin:8px 0 0">كيبانو آخر <span class="num">8</span> تسجيلات هنا، والتسجيلات كاملين (<span class="num">${w.length}</span>) كاينين في الرسم — اسحبو باش ترجع للقدام.</p>`:"");
}
function delWeight(idx){me().weights.splice(idx,1);saveMemberData();renderMember();vibrate(20);toast("تحذف تسجيل الوزن")}
function delBodyWeight(idx){me().bodyWeights.splice(idx,1);saveMemberData();renderMember();vibrate(20);toast("تحذف تسجيل وزن الجسم")}
function quickLogWeight(i){
  if(!markState(memberDay).allowed){toast(markLockMsg(memberDay));vibrate(25);renderMyProgram();return}
  const e=dayEx(me(),memberDay)[i],input=$("qw-"+i),kg=parseFloat(input.value);
  if(!e||!(kg>0)){toast("دخل الوزن بالكيلو أولاً");input.focus();return}
  logWeight(me(),e.name,kg);e.done=true;weightEx=e.name;
  saveMemberData();renderMember();vibrate([30,40,60]);
  toast("تسجل "+kg+" kg في "+e.name+" — تسجل في حسابك ★");
}
function applyMyTemplate(i){
  const k=TEMPLATE_KEYS[i];
  me().program=WEEK_TEMPLATES[k]();saveMemberData();renderMember();vibrate([25,40,25]);
  toast("تطبق برنامج "+k+" على الأسبوع ديالك — تسجل في حسابك ✓");
}
function toggleEx(i){
  const list=dayEx(me(),memberDay),e=list[i];if(!e)return;
  if(!markState(memberDay).allowed){toast(markLockMsg(memberDay));vibrate(25);renderMyProgram();return}
  e.done=!e.done;saveMemberData();renderMyProgram();vibrate(e.done?[30,40,60]:15);
  if(list.length&&list.every(x=>x.done)){burst(innerWidth/2,innerHeight/2);toast("ساليتي تمارين "+dayOf(memberDay).ar+" كاملين — برافو! ★")}
}
/* Crossing midnight or the 04:00 deadline with the page open locks/unlocks
   marking right away, without wiping anything the member is typing. */
let markSig="";
setInterval(()=>{
  const n=new Date(),sig=n.toDateString()+"|"+(n.getHours()<MARK_DEADLINE_HOUR?"grace":"day");
  if(markSig&&sig!==markSig&&$("myProgram"))renderMyProgram();
  markSig=sig;
},20000);
function delEx(i){dayEx(me(),memberDay).splice(i,1);saveMemberData();renderMember();toast("تحذف التمرين من "+dayOf(memberDay).ar)}
$("addExForm").addEventListener("submit",e=>{e.preventDefault();
  dayEx(me(),memberDay).push(EX($("exName").value.trim(),+$("exSets").value,+$("exReps").value));
  $("exName").value="";saveMemberData();renderMember();vibrate(25);
  toast("تزاد التمرين في "+dayOf(memberDay).en+" — "+dayOf(memberDay).ar+" وتسجل في حسابك ✓")});
$("addWeightForm").addEventListener("submit",e=>{e.preventDefault();
  const kg=parseFloat($("wKg").value);if(!(kg>0))return;
  logWeight(me(),weightEx,kg);$("wKg").value="";saveMemberData();renderMember();vibrate([30,40,60]);
  toast("تسجل "+kg+" kg في "+weightEx+" — تسجل في حسابك، كمل هكذا ★")});
$("addBodyWeightForm").addEventListener("submit",e=>{e.preventDefault();
  const kg=parseFloat($("bwKg").value);
  if(!(kg>=25&&kg<=350)){toast("دخل وزن جسمك بالكيلو، مثال: 72.5");$("bwKg").focus();return}
  const m=me();if(!Array.isArray(m.bodyWeights))m.bodyWeights=[];
  m.bodyWeights.push({kg,date:now()});
  $("bwKg").value="";saveMemberData();renderMember();vibrate([30,40,60]);
  toast("تسجل وزن جسمك "+fmtKg(kg)+" kg اليوم — تسجل في حسابك ★")});
function bookClass(id){
  const c=S.classes.find(x=>x.id===id),m=me(),i=c.booked.indexOf(m.name);
  if(isBooked(c)){
    if(i>=0)c.booked.splice(i,1);
    if(accountMember)accountMember.bookings=accountMember.bookings.filter(x=>x!==id);
    toast("تلغى الحجز ديال "+c.name);vibrate(20);
  }else{
    if(i<0)c.booked.push(m.name);
    if(accountMember&&!accountMember.bookings.includes(id))accountMember.bookings.push(id);
    toast("تحجزات بلاصتك في "+c.name+" — تسجلت في حسابك ★");vibrate([40,50,40,50,90]);burst(innerWidth/2,innerHeight*.6);
  }
  saveMemberData();renderMember();
}
/* No member-side renewal: expiry/frozen/plan change only in the owner
   panel, after the owner confirms cash payment in the gym. */


/* ================= admin QR: static signed badge for admin accounts =================
   Admin accounts (app_metadata role "owner") get their OWN QR, separate
   from the member QR. It is STATIC on purpose: it does not rotate every
   30 seconds like a member code. But static does not mean forgeable:
   the payload {account id, name, title} is HMAC-signed with a secret
   generated on that admin's own phone and stored only there, and the
   door verifies it against the admin registry kept on the door device.
   An admin registers on the door device once — automatically when they
   sign in on it, or by handing the owner their one-time registration
   code to paste in the panel. Unknown account id or bad signature =
   refused, and the door shows the name/title from the registry entry,
   never from the scanned payload, so nobody can fabricate a code
   claiming to be مول لاصال or المطور. Scanning it never opens a member
   subscription and never records a member check-in: the door shows a
   distinct gold panel naming who this is. If a screenshot of the badge
   leaks, the admin rotates the secret and the old code dies. */
const ADMIN_TITLES=["مول لاصال","المطور","المدرب","إدارة الصالة"];
const ADMIN_REGISTRY_KEY="starfitness_admin_registry_v1";
function adminTitle(){
  if(!currentUser)return "مول لاصال";
  const md=currentUser.app_metadata||{},um=currentUser.user_metadata||{};
  if(typeof md.admin_title==="string"&&md.admin_title.trim())return md.admin_title.trim().slice(0,40);
  if(Array.isArray(md.roles)&&md.roles.includes("developer"))return "المطور";
  if(typeof um.admin_title==="string"&&um.admin_title.trim())return um.admin_title.trim().slice(0,40);
  try{const t=localStorage.getItem("starfitness_admin_title_"+currentUser.id);if(t)return t.slice(0,40)}catch(e){}
  return "مول لاصال";
}
const adminName=()=>authName()||(currentUser?currentUser.email.split("@")[0]:"");
function adminSecret(){
  if(!isOwnerAccount())return null;
  const key="starfitness_admin_secret_"+currentUser.id;
  try{
    let sec=localStorage.getItem(key);
    if(!sec||!/^[0-9a-f]{24,64}$/i.test(sec)){sec=genQrSecret();localStorage.setItem(key,sec)}
    return sec;
  }catch(e){return null}
}
function adminRegistry(){
  try{const list=JSON.parse(localStorage.getItem(ADMIN_REGISTRY_KEY));
    if(Array.isArray(list))return list.filter(a=>a&&a.i&&a.n&&a.t&&/^[0-9a-f]{24,64}$/i.test(a.s||""));}catch(e){}
  return [];
}
function saveAdminRegistry(list){
  try{localStorage.setItem(ADMIN_REGISTRY_KEY,JSON.stringify(list))}catch(e){}
}
function upsertAdminBadge(entry){
  const list=adminRegistry().filter(a=>a.i!==entry.i);
  list.push(entry);saveAdminRegistry(list);
}
/* Signing in as admin on this device proves the account, so this
   device (the door) registers the badge by itself. */
function ensureSelfRegistered(){
  if(!isOwnerAccount())return;
  const sec=adminSecret();if(!sec)return;
  upsertAdminBadge({i:currentUser.id,n:adminName().slice(0,60),t:adminTitle(),s:sec});
}
async function adminQrText(){
  if(!isOwnerAccount())return null; /* members never get an admin QR */
  const sec=adminSecret();if(!sec)return null;
  const body=b64uEncode(JSON.stringify({i:currentUser.id,n:adminName().slice(0,60),t:adminTitle()}));
  const sig=await qrSig(body,sec,"SF-ADMIN.");
  return sig?"SF-ADMIN.1."+body+"."+sig:null;
}
function adminEnrollCode(){
  if(!isOwnerAccount())return "";
  const sec=adminSecret();if(!sec)return "";
  return "SF-ADMIN-ENROLL."+b64uEncode(JSON.stringify(
    {i:currentUser.id,n:adminName().slice(0,60),t:adminTitle(),s:sec}));
}
function parseAdminQrText(text){
  const t=String(text||"").trim();
  if(!t.startsWith("SF-ADMIN."))return null;
  const m=t.match(/^SF-ADMIN\.1\.([A-Za-z0-9_-]+)\.([0-9a-f]{32})$/);
  if(!m)return{bad:true};
  let p;try{p=JSON.parse(b64uDecode(m[1]))}catch(e){return{bad:true}}
  if(!p||typeof p.i!=="string"||!p.i||p.i.length>80
     ||typeof p.n!=="string"||!p.n.trim()||p.n.length>80
     ||typeof p.t!=="string"||!p.t.trim()||p.t.length>60)return{bad:true};
  return{p,body:m[1],sig:m[2]};
}
function drawQrInto(canvas,text,label){
  if(!canvas||typeof qrcode!=="function"||!text)return;
  const x=canvas.getContext("2d");
  x.fillStyle="#fff";x.fillRect(0,0,canvas.width,canvas.height);
  const qr=qrcode(0,"M");qr.addData(text);qr.make();
  const n=qr.getModuleCount(),quiet=4;
  const cell=Math.floor(canvas.width/(n+quiet*2));
  const off=Math.floor((canvas.width-cell*(n+quiet*2))/2)+quiet*cell;
  x.fillStyle="#0a0a0a";
  for(let r=0;r<n;r++)for(let col=0;col<n;col++)
    if(qr.isDark(r,col))x.fillRect(off+col*cell,off+r*cell,cell,cell);
  canvas.setAttribute("aria-label",label||"QR");
}
function renderAdminQr(){
  const wrap=$("adminQrWrap");if(!wrap)return;
  if(!isOwnerAccount()){wrap.innerHTML="";return}
  ensureSelfRegistered();
  const name=adminName(),title=adminTitle(),registry=adminRegistry();
  wrap.innerHTML=`<div class="admin-qr-card">
    <div class="admin-qr-grid">
      <canvas id="adminQrCanvas" width="460" height="460" aria-label="QR الإدارة ديال ${esc(name)}"></canvas>
      <div>
        <span class="chip amber">QR الإدارة ★ — ثابت وموقّع</span>
        <h3 style="margin-top:10px">QR ديالك نتا، ${esc(name.split(" ")[0])}</h3>
        <p>هادا QR خاص غير بحسابات <bdi>Admin</bdi>، وماشي بحال QR ديال الأعضاء: <b>ثابت وما كيتبدلش</b> كل 30 ثانية، ولكن موقّع بسر خاص بيك، وجهاز الباب كيتحقق منو قبل ما يبين الخانة الذهبية فيها شكون صاحب السكان: <b>${esc(title)}</b> — ما كيتسجلش كدخول عضو وما كيفتح حتى اشتراك، وحتى واحد ما يقدر يصنع QR مزور بصفتك.</p>
        <p><span class="admin-badge">★ ${esc(title)}</span></p>
        <div class="admin-title-row">
          <div class="field"><label for="adminTitleSel">الصفة اللي تبان في السكان</label>
            <select id="adminTitleSel">${ADMIN_TITLES.map(t=>`<option value="${esc(t)}" ${t===title?"selected":""}>${esc(t)}</option>`).join("")}</select></div>
          <button type="button" class="btn sm" onclick="saveAdminTitle()">حفظ الصفة</button>
        </div>
        <div class="field" style="margin-top:16px"><label for="adminEnrollOut">كود تسجيل هاد QR في جهاز الباب — مرة وحدة</label>
          <div class="row"><input id="adminEnrollOut" readonly value="${esc(adminEnrollCode())}" dir="ltr" aria-label="كود تسجيل QR الإدارة">
          <button type="button" class="btn sm ghost" onclick="copyAdminEnroll()">نسخ الكود</button></div>
          <p style="margin:8px 0 0;font-size:13.5px">إلا سكانيتي QR ديالك من جهاز آخر، خاص داك الجهاز يكون مسجل فيه هاد الكود مرة وحدة (ولا تسجل الدخول بحسابك فيه وغادي يتسجل بوحدو). ما تشاركش هاد الكود مع الأعضاء.</p></div>
        <div class="field"><label for="adminEnrollIn">تسجيل QR ديال Admin آخر في هاد الجهاز</label>
          <div class="row"><input id="adminEnrollIn" placeholder="SF-ADMIN-ENROLL.…" dir="ltr" autocomplete="off" aria-label="كود تسجيل Admin آخر">
          <button type="button" class="btn sm" onclick="registerAdminFromCode()">سجل Admin</button></div></div>
        <p style="margin:0 0 8px"><b style="color:#fff">Admins المسجلين في هاد الجهاز (${registry.length}):</b></p>
        ${registry.map(a=>`<div class="row-item" style="margin-bottom:8px"><div class="avatar">★</div>
          <div class="grow"><b>${esc(a.n)}${a.i===currentUser.id?" (نتا)":""}</b><span>${esc(a.t)}</span></div>
          ${a.i===currentUser.id?"":`<button type="button" class="mini-btn danger" onclick="removeAdminBadge('${esc(a.i)}')">حيد التسجيل</button>`}</div>`).join("")}
        <button type="button" class="mini-btn danger" onclick="confirmRegenAdminSecret()">تسربات تصويرة QR ديالي — بدل السر</button>
      </div>
    </div>
  </div>`;
  adminQrText().then(text=>{
    const c=$("adminQrCanvas");
    if(c&&text)drawQrInto(c,text,"QR الإدارة ديال "+name+" — "+title);
  });
}
async function saveAdminTitle(){
  if(!ownerOnly())return;
  const sel=$("adminTitleSel"),title=sel?sel.value:"";
  if(!ADMIN_TITLES.includes(title))return;
  try{localStorage.setItem("starfitness_admin_title_"+currentUser.id,title)}catch(e){}
  if(sb){try{const r=await sb.auth.updateUser({data:{admin_title:title}});
    if(r&&r.data&&r.data.user)currentUser=r.data.user;}catch(e){}}
  renderAdminQr();vibrate([40,50,90]);
  toast("تبدلات الصفة ديالك لـ«"+title+"» — QR الإدارة تحدث ★ إلا كان جهاز الباب جهاز آخر، عاود سجل فيه كود التسجيل باش تبان الصفة الجديدة");
}
function copyAdminEnroll(){
  const input=$("adminEnrollOut");if(!input)return;
  input.select();
  if(navigator.clipboard&&navigator.clipboard.writeText)
    navigator.clipboard.writeText(input.value).then(()=>toast("تنسخ كود تسجيل QR الإدارة ✓"),
      ()=>toast("الكود محدد — نسخو بيدك"));
  else toast("الكود محدد — نسخو بيدك");
  vibrate(20);
}
function registerAdminFromCode(){
  if(!ownerOnly())return;
  const input=$("adminEnrollIn"),code=(input?input.value:"").trim();
  const m=code.match(/^SF-ADMIN-ENROLL\.([A-Za-z0-9_-]+)$/);
  let a=null;
  if(m){try{a=JSON.parse(b64uDecode(m[1]))}catch(e){}}
  if(!a||typeof a.i!=="string"||!a.i||a.i.length>80
     ||typeof a.n!=="string"||!a.n.trim()||a.n.length>80
     ||typeof a.t!=="string"||!a.t.trim()||a.t.length>60
     ||typeof a.s!=="string"||!/^[0-9a-f]{24,64}$/i.test(a.s)){
    toast("هاد كود تسجيل Admin ما صحيحش — تأكد منو وعاود");vibrate([70,50,70]);return;
  }
  upsertAdminBadge({i:a.i,n:a.n.trim(),t:a.t.trim(),s:a.s});
  renderAdminQr();vibrate([40,50,90]);
  toast("تسجل QR الإدارة ديال "+a.n.trim()+" ("+a.t.trim()+") في هاد الجهاز ★");
}
function removeAdminBadge(id){
  if(!ownerOnly())return;
  saveAdminRegistry(adminRegistry().filter(a=>a.i!==id));
  renderAdminQr();vibrate(25);toast("تحيد تسجيل داك Admin من هاد الجهاز");
}
function confirmRegenAdminSecret(){
  if(!ownerOnly())return;
  openModal(`<h3>تبديل سر QR الإدارة</h3>
    <p style="color:var(--mut);line-height:1.95">غادي يتصنع سر جديد وQR جديد، وأي تصويرة قديمة ديال QR ديالك غادي تولي ما خداماش. من بعد خاصك تعاود تسجل الكود الجديد في جهاز الباب إلا كان جهاز آخر.</p>
    <div style="display:flex;gap:10px;margin-top:18px;flex-wrap:wrap">
      <button class="btn" style="flex:1" onclick="doRegenAdminSecret()">آه، بدل السر</button>
      <button class="btn ghost" style="flex:1" onclick="closeModal()">لا، خليه</button>
    </div>`);
}
function doRegenAdminSecret(){
  if(!ownerOnly())return;
  try{localStorage.setItem("starfitness_admin_secret_"+currentUser.id,genQrSecret())}catch(e){}
  closeModal();renderAdminQr();vibrate([50,60,140]);
  toast("تبدل سر QR الإدارة — التصويرة القديمة ما بقاتش خدامة ★");
}
function showAdminDoorResult(entry){
  const box=$("doorResult");
  box.className="admin";
  box.innerHTML=`<div class="avatar">★</div>
    <div class="big" style="color:#ffd91a">دخول الإدارة ★</div>
    <p style="margin:0 0 12px;color:#fff3c4;font-size:20px;font-weight:900">${esc(entry.n)}</p>
    <p style="margin:0 0 14px"><span class="admin-badge">★ ${esc(entry.t)}</span></p>
    <p style="margin:0;color:#e8e2c8;font-weight:800">هادا QR ديال الإدارة، ماشي اشتراك عضو — صاحب هاد السكان هو ${esc(entry.t)} ديال الصالة، وتأكدنا من التوقيع ديالو. ما تسجلش كدخول عضو.</p>`;
  vibrate([70,60,70,60,160]);beep(true);burst(innerWidth/2,innerHeight*.4);
}

/* ================= door: real camera QR scanner ================= */
function renderDoorListOnly(){
  const sel=$("doorMember");if(!sel)return;
  const keep=sel.value;
  sel.innerHTML=S.members.map((m,i)=>`<option value="${i}">${esc(m.name)} — ${m.frozen?"مجمد":daysLeft(m)>0?"باقي "+daysLeft(m)+" نهار":"سالا"}</option>`).join("");
  if(keep!=="")sel.value=keep;
}
function renderDoor(){if(!ownerOnly())return;
  renderDoorListOnly();
  renderCheckins();
  startCamera();
}
function renderCheckins(){
  $("todayCheckins").innerHTML=checkinsToday().length?checkinsToday().slice(0,8).map(c=>`
    <div class="row-item"><div class="avatar">${initials(c.name)}</div>
    <div class="grow"><b>${esc(c.name)}</b><span>دخل مع <span class="num">${fmtT(c.time)}</span></span></div>
    <span class="chip green">دخل ✓</span></div>`).join(""):'<p style="color:var(--mut)">حتى واحد ما دخل اليوم بعد.</p>';
}
/* Manual fallback only, for when the camera cannot run. */
function scanDoor(){if(!ownerOnly())return;
  const m=S.members[+$("doorMember").value]||me();
  showDoorResult(m,{local:true});
}
/* Green/red verdict for one member. m.id is set only when the member is
   in this device's list, which is what makes the cash-renew button and
   the authoritative expiry/frozen state available. */
function showDoorResult(m,opts){
  opts=opts||{};
  const ok=!m.frozen&&daysLeft(m)>0;
  const box=$("doorResult");
  if(ok){
    const recent=S.checkins.find(c=>c.name===m.name&&now()-c.time<5*60000);
    if(!recent){S.checkins.unshift({name:m.name,time:now()});save()}
    box.className="ok";
    box.innerHTML=`<div class="avatar">${initials(m.name)}</div><div class="big" style="color:#5eeaa0">مرحباً ${esc(m.name.split(" ")[0])} ✓</div>
      <p style="margin:0;color:#cdeedd">${esc(m.plan||"اشتراك Star Fitness")} · باقي ليك <b class="num">${daysLeft(m)}</b> نهار · كيسالي <span class="num">${fmtD(m.expiry)}</span></p>
      <p style="color:#8fd8ae;font-weight:800">${recent?"ديجا تسجل الدخول ديالك مع "+fmtT(recent.time)+" — تمرين مزيان! ★":"تمرين مزيان! ★"}</p>`;
    vibrate([70]);beep(true);burst(innerWidth/2,innerHeight*.4);
  }else{
    box.className="no";
    box.innerHTML=`<div class="avatar" style="background:linear-gradient(140deg,#555,#222)">${initials(m.name)}</div>
      <div class="big" style="color:#ffd91a">${m.frozen?"الاشتراك مجمد":"سالي الاشتراك ✕"}</div>
      <p style="margin:0;color:#f3d2d0">${esc(m.name)} · سالا في <span class="num">${fmtD(m.expiry)}</span></p>
      <p style="color:#ffe27a;font-weight:800">${m.id?"الاشتراك سالي — تقدر تجدد ليه في الحين ملي يخلص كاش.":"الاشتراك سالي — توجه للاستقبال باش تجدد وتخلص كاش."}</p>
      ${m.id?`<button class="btn" onclick="confirmCashRenew('${m.id}',true)">تخلص كاش — جدد ليه ودخلو</button>`:""}`;
    vibrate([90,70,90,70,220]);beep(false);
  }
  renderCheckins();
}
function showDoorError(title,msg){
  const box=$("doorResult");
  box.className="no";
  box.innerHTML=`<div class="avatar" style="background:linear-gradient(140deg,#555,#222)">✕</div>
    <div class="big" style="color:#ffd91a">${esc(title)}</div>
    <p style="margin:0;color:#f3d2d0">${esc(msg)}</p>`;
  vibrate([90,70,90,70,220]);beep(false);
}
/* One decoded QR string, from the camera or from an image file. */
let lastScanText="",lastScanAt=0;
async function handleScannedText(text){
  const t=String(text||"").trim();
  if(!t)return;
  if(t===lastScanText&&now()-lastScanAt<4000)return; /* same code still in frame */
  lastScanText=t;lastScanAt=now();
  if(!ownerOnly())return;
  const wrap=$("camWrap");
  const adminRes=parseAdminQrText(t);
  if(adminRes){
    /* Admin badge: accepted only if this device knows that admin
       (registered once) AND the HMAC signature verifies with the
       registered secret. The name/title shown come from the registry,
       never from the scanned payload. */
    const entry=adminRes.bad?null:adminRegistry().find(a=>a.i===adminRes.p.i);
    if(adminRes.bad||!entry||await qrSig(adminRes.body,entry.s,"SF-ADMIN.")!==adminRes.sig){
      showDoorError("الكود ما صحيحش ✕",!adminRes.bad&&!entry
        ?"هاد QR ديال Admin ما مسجلش في هاد الجهاز. خاص صاحب الحساب يسجل الدخول بحسابو في هاد الجهاز مرة وحدة، ولا يعطي كود تسجيل QR الإدارة ديالو لصاحب الصالة يسجلو في لوحة التحكم."
        :"هاد QR ديال الإدارة ما دازش من التحقق ديال التوقيع. خاص صاحب الحساب يوري QR الإدارة الأصلي من لوحة التحكم ديالو.");
      setCamStatus("ما تقبلش هاد الكود — QR الإدارة ما تأكدش.","err");
    }else{
      if(wrap){wrap.classList.add("hit");setTimeout(()=>wrap.classList.remove("hit"),900)}
      showAdminDoorResult(entry);
      setCamStatus("تسكانا QR الإدارة ديال "+entry.n+" ("+entry.t+") — وجه الكاميرا للعضو الجاي.","ok");
    }
    return;
  }
  const res=parseQrText(t);
  if(res.error){
    if(res.error==="foreign")showDoorError("ماشي QR ديال Star Fitness","هاد الكود ما عندو حتى علاقة بالصالة. خاص العضو يوري QR ديالو من فضاء العضو في الموقع.");
    else if(res.error==="stale")showDoorError("الكود قديم ✕","هاد QR سالات الصلاحية ديالو — التصويرة ما كتنفعش. خاص العضو يحل فضاء العضو ويوري الكود ديال دابا.");
    else if(res.error==="future")showDoorError("التوقيت ما متطابقش","توقيت تلفون العضو ما متطابقش مع هاد التلفون. صلح التوقيت التلقائي في التلفونين وعاود السكان.");
    else showDoorError("الكود ما صحيحش ✕","هاد QR ما دازش من التحقق. خاص العضو يوري الكود الأصلي من فضاء العضو ديالو.");
    setCamStatus("ما تقبلش هاد الكود — وجه الكاميرا لكود آخر.","err");
    return;
  }
  const p=res.p;
  /* Membership is judged ONLY from this device's member list: the QR
     proves which member id is standing at the door right now, never
     whether their subscription is valid. Unknown id = refused, even
     with a perfectly signed, current code. */
  const matches=S.members.filter(x=>x.id===p.i);
  const local=matches.length===1?matches[0]:null;
  if(matches.length>1){
    showDoorError("الكود ما صحيحش ✕","هاد QR كيقابل كثر من عضو واحد في اللائحة، فما تسجل حتى دخول. خاص صاحب الصالة يصلح اللائحة ويعاود يعطي كود الربط للعضو الصحيح.");
    setCamStatus("ما تقبلش هاد الكود — الهوية ما واضحةش.","err");
    return;
  }
  if(!local){
    showDoorError("العضو ما كاينش في اللائحة","هاد QR ديال "+p.n+"، ولكن ما لقيناهش في لائحة الأعضاء ديال هاد الجهاز. خاص صاحب الصالة يزيد العضو في اللائحة ديال هاد الجهاز أولاً، من بعد غادي يتسكاني عادي.");
    setCamStatus("هاد العضو ما كاينش في لائحة هاد الجهاز — ما تسجل حتى دخول.","err");
    return;
  }
  if(!local.qrSecret||await qrSig(res.body,local.qrSecret)!==res.sig){
    showDoorError("الكود ما صحيحش ✕","هاد QR ما دازش من التحقق ديال "+local.name+". خاص العضو يربط تلفونو بكود الربط اللي عطاه صاحب الصالة، ويوري الكود الأصلي من فضاء العضو.");
    setCamStatus("ما تقبلش هاد الكود — التوقيع ما صحيحش.","err");
    return;
  }
  if(wrap){wrap.classList.add("hit");setTimeout(()=>wrap.classList.remove("hit"),900)}
  showDoorResult(local,{local:true});
  setCamStatus("تسكانا QR ديال "+local.name+" — وجه الكاميرا للعضو الجاي.","ok");
}

/* ---- camera engine: getUserMedia + BarcodeDetector / jsQR ---- */
let camStream=null,camTimer=null,camBusy=false,camWanted=false,camFacing="environment",camTorchOn=false;
const camCanvas=document.createElement("canvas");
let barcodeDetector=null;
try{
  if("BarcodeDetector" in window)barcodeDetector=new BarcodeDetector({formats:["qr_code"]});
}catch(e){barcodeDetector=null}
function setCamStatus(msg,kind){
  const el=$("camStatus");if(!el)return;
  el.textContent=msg;el.className=kind||"";
}
function setCamUI(live){
  const wrap=$("camWrap");if(wrap)wrap.classList.toggle("live",live);
  const t=$("camToggle");if(t)t.textContent=live?"وقف الكاميرا":"شغل الكاميرا";
  const flip=$("camFlip");if(flip)flip.hidden=!live;
  if(!live){const th=$("camTorch");if(th)th.hidden=true;camTorchOn=false}
}
async function startCamera(){
  if(camStream||camBusy)return;
  if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){
    setCamStatus("هاد المتصفح ما كيدعمش الكاميرا من الموقع. جرب Chrome، ولا استعمل «سكاني من تصويرة» ولا الفحص اليدوي لتحت.","err");
    return;
  }
  if(!window.isSecureContext){
    setCamStatus("الكاميرا كتخدم غير في رابط آمن HTTPS. حل الموقع من الرابط الرسمي ديالو وعاود.","err");
    return;
  }
  camWanted=true;camBusy=true;
  setCamStatus("كنشعل الكاميرا… إلا طلب منك المتصفح الإذن، ضغط «سماح».");
  try{
    camStream=await navigator.mediaDevices.getUserMedia({
      video:{facingMode:{ideal:camFacing},width:{ideal:1280},height:{ideal:1280}},
      audio:false
    });
  }catch(err){
    camBusy=false;camWanted=false;setCamUI(false);
    if(err&&(err.name==="NotAllowedError"||err.name==="SecurityError"))
      setCamStatus("ما تعطاش الإذن للكاميرا. ضغط على قفل الرابط في المتصفح، سماح للكاميرا، من بعد ضغط «شغل الكاميرا».","err");
    else if(err&&(err.name==="NotFoundError"||err.name==="OverconstrainedError"))
      setCamStatus("ما لقينا حتى كاميرا في هاد الجهاز. استعمل «سكاني من تصويرة» ولا الفحص اليدوي لتحت.","err");
    else if(err&&err.name==="NotReadableError")
      setCamStatus("الكاميرا مشغولة في تطبيق آخر. سدو وعاود ضغط «شغل الكاميرا».","err");
    else
      setCamStatus("ما قدرناش نشعلو الكاميرا. عاود المحاولة، ولا استعمل «سكاني من تصويرة» ولا الفحص اليدوي لتحت.","err");
    return;
  }
  camBusy=false;
  const video=$("camVideo");
  if(!video){stopCamera();return}
  video.srcObject=camStream;
  try{await video.play()}catch(e){}
  setCamUI(true);
  setCamStatus("الكاميرا خدامة — وجهها لكود QR اللي في تلفون العضو وخليه واضح في الإطار.");
  const track=camStream.getVideoTracks()[0];
  const caps=track&&track.getCapabilities?track.getCapabilities():{};
  const th=$("camTorch");if(th)th.hidden=!(caps&&caps.torch);
  clearInterval(camTimer);
  camTimer=setInterval(decodeCamFrame,140);
}
function stopCamera(){
  camWanted=false;
  clearInterval(camTimer);camTimer=null;
  if(camStream){camStream.getTracks().forEach(t=>t.stop());camStream=null}
  const video=$("camVideo");if(video)video.srcObject=null;
  setCamUI(false);
}
function toggleCamera(){
  if(camStream){stopCamera();setCamStatus("وقفتي الكاميرا. ضغط «شغل الكاميرا» ملي تبغي تسكاني عضو آخر.")}
  else startCamera();
}
function flipCamera(){
  camFacing=camFacing==="environment"?"user":"environment";
  const wasWanted=camWanted||!!camStream;
  stopCamera();
  if(wasWanted)startCamera();
}
async function toggleTorch(){
  if(!camStream)return;
  const track=camStream.getVideoTracks()[0];
  if(!track)return;
  camTorchOn=!camTorchOn;
  try{await track.applyConstraints({advanced:[{torch:camTorchOn}]});
    $("camTorch").textContent=camTorchOn?"طفي الضوء":"الضوء";
  }catch(e){camTorchOn=false;setCamStatus("الضوء ما خدامش في هاد الكاميرا.","err")}
}
async function decodeCamFrame(){
  if(!camStream||camBusy)return;
  const video=$("camVideo");
  if(!video||video.readyState<2||!video.videoWidth)return;
  camBusy=true;
  try{
    if(barcodeDetector){
      const codes=await barcodeDetector.detect(video);
      if(codes&&codes.length&&codes[0].rawValue)handleScannedText(codes[0].rawValue);
    }else if(typeof jsQR==="function"){
      /* Centre square of the frame, scaled down: fast enough to run
         several times a second and big enough to read a phone QR. */
      const side=Math.min(video.videoWidth,video.videoHeight);
      const size=Math.min(640,side);
      camCanvas.width=size;camCanvas.height=size;
      const ctx=camCanvas.getContext("2d",{willReadFrequently:true});
      ctx.drawImage(video,(video.videoWidth-side)/2,(video.videoHeight-side)/2,side,side,0,0,size,size);
      const img=ctx.getImageData(0,0,size,size);
      const code=jsQR(img.data,size,size,{inversionAttempts:"attemptBoth"});
      if(code&&code.data)handleScannedText(code.data);
    }
  }catch(e){/* one bad frame must never kill the scanner */}
  camBusy=false;
}
/* Decode a QR from a chosen image (a screenshot of the member QR):
   the same verification as the camera, for testing on one phone. */
function scanQrImage(input){
  const file=input.files&&input.files[0];
  input.value="";
  if(!file)return;
  const url=URL.createObjectURL(file);
  const img=new Image();
  img.onload=()=>{
    URL.revokeObjectURL(url);
    const scale=Math.min(1,1280/Math.max(img.naturalWidth,img.naturalHeight));
    const w=Math.max(1,Math.round(img.naturalWidth*scale)),h=Math.max(1,Math.round(img.naturalHeight*scale));
    camCanvas.width=w;camCanvas.height=h;
    const ctx=camCanvas.getContext("2d",{willReadFrequently:true});
    ctx.drawImage(img,0,0,w,h);
    let text="";
    if(typeof jsQR==="function"){
      const data=ctx.getImageData(0,0,w,h);
      const code=jsQR(data.data,w,h,{inversionAttempts:"attemptBoth"});
      if(code&&code.data)text=code.data;
    }
    if(text)handleScannedText(text);
    else{
      showDoorError("ما لقينا حتى QR","هاد التصويرة ما فيهاش كود QR واضح. اختار تصويرة فيها الكود كامل وباين، ولا سكاني بالكاميرا مباشرة.");
      setCamStatus("ما تقراش QR من هاد التصويرة.","err");
    }
  };
  img.onerror=()=>{URL.revokeObjectURL(url);setCamStatus("هاد الملف ما تقراش كتصويرة.","err")};
  img.src=url;
}
/* Leaving the door view or hiding the tab releases the camera;
   coming back to the door restarts it if it was wanted. */
document.addEventListener("visibilitychange",()=>{
  if(document.hidden){if(camStream){const wanted=camWanted;stopCamera();camWanted=wanted}}
  else if(camWanted&&document.querySelector("#view-door.on"))startCamera();
});
function confirmCashRenew(id,scanAfter){if(!ownerOnly())return;
  const m=S.members.find(x=>x.id===id);if(!m)return;
  const amount=m.plan.includes("3 شهور")?600:250;
  openModal(`<h3>تأكيد الخلاص كاش</h3>
    <p style="color:var(--mut);line-height:1.95">واش <b style="color:#fff">${esc(m.name)}</b> خلّص ليك <b style="color:#ffe27a">${amount} درهم كاش</b> في الصالة؟ غير ملي تأكد الخلاص غادي يتزاد ليه شهر ويتسجل في الخلاص.</p>
    <div style="display:flex;gap:10px;margin-top:18px;flex-wrap:wrap">
      <button class="btn" style="flex:1" onclick="doCashRenew('${id}',${scanAfter?"true":"false"})">آه، تخلص كاش — زيد شهر</button>
      <button class="btn ghost" style="flex:1" onclick="closeModal()">لا، ما تخلصش بعد</button>
    </div>`);
}
function doCashRenew(id,scanAfter){if(!ownerOnly())return;
  closeModal();renewMember(id);
  if(scanAfter){const m=S.members.find(x=>x.id===id);if(m)showDoorResult(m,{local:true});renderDoorListOnly()}
  else if(document.querySelector("#view-owner.on"))renderOwner();
}
function renewMember(id){if(!ownerOnly())return;
  const m=S.members.find(x=>x.id===id);if(!m)return;
  m.expiry=Math.max(now(),m.expiry)+30*DAY;m.frozen=false;
  S.payments.unshift({id:"p"+now(),member:m.name,amount:m.plan.includes("3 شهور")?600:250,date:now(),method:"كاش"});
  save();vibrate([50,60,140]);toast("تجدد اشتراك "+m.name+" ✓");
}

/* ================= owner ================= */
let ownerTab="alerts";
const OTABS=[["alerts"," قربو يساليو"],["today","اليوم"],["members","الأعضاء"],["programs"," برامج الأعضاء"],["payments","الخلاص"],["control","التحكم"]];
function waLink(m){
  const phone="212"+m.phone.replace(/^0/,"").replace(/\D/g,"");
  const txt=`السلام ${m.name.split(" ")[0]}، معاك Star Fitness ★ الاشتراك ديالك ${daysLeft(m)>0?"غادي يسالي بعد "+daysLeft(m)+" نهار":"سالا"} (${fmtD(m.expiry)}). مرحباً بيك تجدد في الصالة ولا جاوبنا هنا.`;
  return `https://wa.me/${phone}?text=${encodeURIComponent(txt)}`;
}
function memberRow(m,actions){
  const d=daysLeft(m);
  const chip=m.frozen?'<span class="chip amber">مجمد </span>':d<0?'<span class="chip red">سالا</span>':d<=7?`<span class="chip amber">باقي <span class="num">${d}</span> نهار</span>`:`<span class="chip green">باقي <span class="num">${d}</span> نهار</span>`;
  return `<div class="row-item"><div class="avatar">${initials(m.name)}</div>
    <div class="grow"><b>${esc(m.name)}</b><span>${esc(m.plan)} · كيسالي <span class="num">${fmtD(m.expiry)}</span><br><span class="num" dir="ltr">${esc(m.phone)}</span></span></div>
    ${chip}${actions||""}</div>`;
}
function renderOwner(){if(!ownerOnly())return;
  renderAdminQr();
  const active=S.members.filter(m=>daysLeft(m)>0&&!m.frozen).length;
  const expiring=S.members.filter(m=>!m.frozen&&daysLeft(m)<=7);
  const monthRev=S.payments.filter(p=>now()-p.date<30*DAY).reduce((a,p)=>a+p.amount,0);
  $("kpis").innerHTML=`
    <div class="kpi"><b class="num">${active}</b><span>عضو نشيط</span></div>
    <div class="kpi"><b class="num" style="color:#ffe27a">${expiring.length}</b><span>قربو يساليو (7 أيام)</span></div>
    <div class="kpi"><b class="num">${monthRev.toLocaleString("fr-FR")} <small style="font-size:15px">درهم</small></b><span>مداخيل آخر 30 نهار</span></div>
    <div class="kpi"><b class="num">${checkinsToday().length}</b><span>دخلو اليوم بكود QR</span></div>`;
  $("ownerTabs").innerHTML=OTABS.map(t=>`<button class="${ownerTab===t[0]?"on":""}" onclick="ownerTab='${t[0]}';renderOwner();vibrate(10)">${t[1]}</button>`).join("");
  const B=$("ownerBody");
  if(ownerTab==="alerts"){
    B.innerHTML=`<div class="panel"><h3>قربو يساليو — صيفط ليهم تذكير</h3>
      <p class="hint">ضغطة وحدة كتحل واتساب بميساج واجد فيه الاسم وتاريخ الانتهاء.</p>
      ${expiring.length?expiring.sort((a,b)=>daysLeft(a)-daysLeft(b)).map(m=>memberRow(m,
        `<a class="wa" href="${waLink(m)}" target="_blank" rel="noopener" onclick="vibrate(25)">واتساب </a>
         <button class="mini-btn" onclick="confirmCashRenew('${m.id}',false)">تخلص كاش — جدد شهر</button>`)).join("")
        :'<p style="color:var(--mut)">حتى واحد ما قرب يسالي. كلشي مزيان ✓</p>'}</div>`;
  }
  else if(ownerTab==="today"){
    const booked=S.classes.flatMap(c=>c.booked.map(n=>({n,c:c.name,time:c.time})));
    B.innerHTML=`<div class="grid g2" style="align-items:start">
      <div class="panel"><h3>دخلو اليوم (${checkinsToday().length})</h3><p class="hint">من سكان QR في الباب.</p>
        ${checkinsToday().map(c=>`<div class="row-item"><div class="avatar">${initials(c.name)}</div><div class="grow"><b>${esc(c.name)}</b><span><span class="num">${fmtT(c.time)}</span></span></div><span class="chip green">✓</span></div>`).join("")||'<p style="color:var(--mut)">حتى واحد بعد.</p>'}</div>
      <div class="panel"><h3>حجوزات الحصص (${booked.length})</h3><p class="hint">شكون حاجز في كل حصة.</p>
        ${S.classes.map(c=>`<div class="row-item"><div class="avatar"><span class="glove" aria-hidden="true">★</span></div><div class="grow"><b>${esc(c.name)}</b><span>${esc(c.day)} · <span class="num">${c.time}</span></span></div><span class="chip ${c.booked.length>=c.cap?"red":"green"}"><span class="num">${c.booked.length}/${c.cap}</span></span></div>`).join("")}</div></div>`;
  }
  else if(ownerTab==="members"){
    B.innerHTML=`<div class="panel"><h3>الأعضاء (${S.members.length})</h3>
      <p class="hint">بحث، تعديل، تجميد، تجديد ولا حذف — كلشي من هنا.</p>
      <div style="display:flex;gap:8px;margin-bottom:16px;flex-wrap:wrap">
        <input id="mSearch" placeholder="قلب بالاسم ولا النمرة…" oninput="filterMembers(this.value)" style="flex:1;min-width:200px">
        <button class="btn sm" onclick="memberForm()">+ عضو جديد</button>
        <button class="mini-btn" onclick="exportCSV('members')">تصدير CSV</button>
      </div><div id="memberList">${S.members.map(m=>memberRow(m,memberActions(m))).join("")}</div></div>`;
  }
  else if(ownerTab==="programs"){
    renderOwnerPrograms(B);
  }
  else if(ownerTab==="payments"){
    B.innerHTML=`<div class="panel"><h3>سجل الخلاص</h3><p class="hint">كل تجديد كيتسجل هنا بوحدو.</p>
      <div style="margin-bottom:16px"><button class="mini-btn" onclick="exportCSV('payments')">تصدير CSV</button></div>
      ${S.payments.slice(0,20).map(p=>`<div class="row-item"><div class="avatar">د</div>
        <div class="grow"><b>${esc(p.member)}</b><span><span class="num">${fmtD(p.date)}</span> · ${esc(p.method)}</span></div>
        <b class="num" style="color:#5eeaa0">${p.amount} درهم</b></div>`).join("")}</div>`;
  }
  else{
    B.innerHTML=`
    <div class="grid g2" style="align-items:start">
      <div class="panel"><h3>الأثمنة</h3><p class="hint">بدل الثمن هنا وغادي يتبدل في الواجهة عند الأعضاء مباشرة.</p>
        ${S.prices.map((p,i)=>`<div class="field"><label>${esc(p.name)}</label>
          <div class="price-field-row"><input type="number" id="price${i}" value="${p.amount}" min="0"><span>درهم ${esc(p.per.replace("/ شهر","في الشهر").replace("/ 3 شهور","ديال 3 شهور"))}</span></div></div>`).join("")}
        <button class="btn sm" onclick="savePrices()">حفظ الأثمنة</button></div>
      <div class="panel"><h3>نصيحة جديدة للأعضاء</h3><p class="hint">كتبان مباشرة في الواجهة وفضاء العضو.</p>
        <div class="field"><label>العنوان</label><input id="tipTitle" placeholder="مثال: الترطيب"></div>
        <div class="field"><label>النصيحة</label><textarea id="tipBody" rows="3" placeholder="اشرب الماء قبل وبعد التمرين…"></textarea></div>
        <button class="btn sm" onclick="addTip()">نشر النصيحة</button>
        <div style="margin-top:16px">${S.tips.map((t,i)=>`<div class="tip"><b>${esc(t.title)}</b> — ${esc(t.body)} <button class="del" style="float:left" onclick="deleteTip(${i})">✕</button></div>`).join("")}</div></div>
      <div class="panel"><h3>الحصص</h3><p class="hint">زيد حصة جديدة ولا حذف وحدة — الحجز كيتبدل عند الأعضاء.</p>
        ${S.classes.map((c,i)=>`<div class="row-item"><div class="grow"><b>${esc(c.name)}</b><span>${esc(c.day)} · <span class="num">${c.time}</span> · سعة <span class="num">${c.cap}</span></span></div>
          <button class="mini-btn danger" onclick="deleteClass(${i})">حذف</button></div>`).join("")}
        <form id="classForm" style="display:grid;gap:8px;margin-top:12px">
          <input id="clName" placeholder="اسم الحصة… مثال: Boxing — صباحي" required>
          <div class="class-form-row">
            <input id="clDay" placeholder="الأيام" required><input id="clTime" type="time" value="18:00" required>
            <input id="clCap" type="number" value="14" min="2" max="60" aria-label="السعة"></div>
          <button class="btn sm" type="submit">زيد الحصة</button></form></div>
      <div class="panel"><h3>البرامج الواجدة والبيانات</h3><p class="hint">برامج أسبوعية واجدة من <bdi>Monday</bdi> حتى <bdi>Sunday</bdi>: العضو يقدر يختار واحد، ونتا تقدر تطبق أي واحد على أي عضو بوحدو من تبويب «برامج الأعضاء».</p>
        ${TEMPLATE_KEYS.map(k=>{const w=WEEK_TEMPLATES[k]();const days=DAYS.filter(d=>w[d.id].length);const n=days.reduce((a,d)=>a+w[d.id].length,0);
          return `<div class="row-item"><div class="grow"><b>${esc(k)}</b><span>${days.map(d=>d.en).join(" · ")}</span></div><span class="chip"><span class="num">${days.length}</span> أيام · <span class="num">${n}</span> تمرين</span></div>`}).join("")}
        <button class="btn sm" style="margin-top:6px" onclick="ownerTab='programs';renderOwner()">بدل برنامج عضو بوحدو </button>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:16px">
          <button class="mini-btn" onclick="exportCSV('members')">نسخة الأعضاء CSV</button>
          <button class="mini-btn" onclick="exportCSV('payments')">نسخة الخلاص CSV</button>
          <button class="mini-btn danger" onclick="resetDemo()">إعادة تعيين البيانات</button>
        </div></div>
    </div>`;
    $("classForm").addEventListener("submit",e=>{e.preventDefault();if(!ownerOnly())return;
      S.classes.push({id:"c"+now(),name:$("clName").value.trim(),day:$("clDay").value.trim(),time:$("clTime").value,cap:+$("clCap").value,booked:[]});
      save();renderOwner();vibrate([30,40,60]);toast("تزادت الحصة — بانت عند الأعضاء ✓")});
  }
}
/* ---- coach: edit ONE member's weekly program ---- */
let ownerProgId=null,ownerDay="mon";
const ownerProgMember=()=>S.members.find(m=>m.id===ownerProgId)||S.members[0];
function openMemberProgram(id){if(!ownerOnly())return;ownerProgId=id;ownerDay=todayId();ownerTab="programs";renderOwner();vibrate(15);
  setTimeout(()=>{const el=$("progEditor");if(el)el.scrollIntoView({behavior:reduced?"auto":"smooth",block:"start"})},60)}
function selectProgMember(id){if(!ownerOnly())return;ownerProgId=id;renderOwner();vibrate(10)}
function setOwnerDay(day){if(!ownerOnly())return;ownerDay=day;renderOwner();vibrate(10)}
function renderOwnerPrograms(B){if(!ownerOnly())return;
  if(!S.members.length){B.innerHTML='<div class="panel"><h3>برامج الأعضاء</h3><p class="hint">ما كاين حتى عضو بعد.</p></div>';return}
  const m=ownerProgMember();ownerProgId=m.id;
  const d=dayOf(ownerDay),list=dayEx(m,ownerDay);
  const lastWeights=exerciseNames(m).map(n=>({n,w:lastWeight(m,n)})).filter(x=>x.w)
    .sort((a,b)=>b.w.date-a.w.date).slice(0,6);
  B.innerHTML=`
  <div class="panel">
    <h3>برنامج كل عضو بوحدو </h3>
    <p class="hint">اختار العضو، من بعد اختار النهار من <bdi>Monday</bdi> حتى <bdi>Sunday</bdi> وبدل ليه التمارين والمجموعات والتكرارات والوزن المستهدف. التبديل كيبان غير عند هاد العضو في فضاء العضو ديالو، ماشي عند الأعضاء الآخرين.</p>
    <div class="field"><label for="progMemberSelect">العضو</label>
      <select id="progMemberSelect" onchange="selectProgMember(this.value)">
        ${S.members.map(x=>`<option value="${x.id}" ${x.id===m.id?"selected":""}>${esc(x.name)} — ${trainingDays(x)} أيام تدريب · ${totalEx(x)} تمرين</option>`).join("")}
      </select></div>
    <details class="prog-all"><summary>شوف الأعضاء كاملين وبرنامج كل واحد</summary>
    <div class="prog-member-grid">
      ${S.members.map(x=>`<button type="button" class="prog-member ${x.id===m.id?"on":""}" onclick="selectProgMember('${x.id}')">
        <span class="avatar">${initials(x.name)}</span>
        <span class="grow"><b>${esc(x.name)}</b><span>${esc(x.plan)}<br><span class="num">${trainingDays(x)}</span> أيام · <span class="num">${totalEx(x)}</span> تمرين في الأسبوع</span></span>
        ${x.id===m.id?'<span class="chip red">كيتبدل دابا</span>':""}
      </button>`).join("")}
    </div></details>
  </div>
  <div class="panel" id="progEditor">
    <h3>برنامج ${esc(m.name)}</h3>
    <p class="hint">طبق عليه برنامج واجد كامل، ولا قاد ليه كل نهار بوحدو من تحت.</p>
    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:16px">
      ${TEMPLATE_KEYS.map((k,i)=>`<button class="mini-btn" onclick="ownerApplyTemplate(${i})">طبق: ${esc(k)}</button>`).join("")}
    </div>
    <div class="week-strip" role="tablist" aria-label="أيام أسبوع العضو">${weekStripHTML(m,ownerDay,"setOwnerDay")}</div>
    <div class="day-head"><b><bdi>${d.en}</bdi> — ${d.ar}</b>
      ${list.length?`<span class="chip"><span class="num">${list.length}</span> تمارين</span>`:'<span class="chip">نهار راحة</span>'}
      ${list.length?`<button class="mini-btn danger" onclick="ownerClearDay()">خليه نهار راحة</button>`:""}
    </div>
    ${list.length?list.map((e,i)=>{
      const last=lastWeight(m,e.name);
      return `<div class="owner-ex">
        <div class="ex-name-field"><label for="oe-name-${i}">اسم التمرين</label>
          <input id="oe-name-${i}" value="${esc(e.name)}"></div>
        <div><label for="oe-sets-${i}">المجموعات</label>
          <input id="oe-sets-${i}" type="number" min="1" max="20" value="${e.sets}"></div>
        <div><label for="oe-reps-${i}">التكرارات</label>
          <input id="oe-reps-${i}" type="number" min="1" max="200" value="${e.reps}"></div>
        <div><label for="oe-kg-${i}">الوزن kg</label>
          <input id="oe-kg-${i}" type="number" min="0" max="500" step="0.5" value="${e.kg||""}" placeholder="—"></div>
        <div class="ex-actions">
          <button class="btn sm" onclick="ownerSaveEx(${i})">حفظ التبديل</button>
          <button class="mini-btn danger" onclick="ownerDelEx(${i})">حذف التمرين</button>
          ${last?`<span class="chip green">آخر وزن سجلو العضو: <span class="num">${last.kg} kg</span> · <span class="num">${fmtD(last.date)}</span></span>`:'<span class="chip">العضو ما سجل حتى وزن في هاد التمرين</span>'}
        </div>
      </div>`}).join("")
    :`<div class="rest-box"><b>نهار راحة عند ${esc(m.name.split(" ")[0])}</b>زيد ليه تمرين من تحت إلا بغيتي هاد النهار يولي نهار تدريب.</div>`}
    <form class="owner-ex-form" onsubmit="return ownerAddEx(event)">
      <input id="oeNewName" placeholder="تمرين جديد لهاد العضو في ${d.ar}…" required aria-label="اسم التمرين الجديد">
      <input id="oeNewSets" type="number" min="1" max="20" value="4" aria-label="المجموعات" title="المجموعات">
      <input id="oeNewReps" type="number" min="1" max="200" value="10" aria-label="التكرارات" title="التكرارات">
      <input id="oeNewKg" type="number" min="0" max="500" step="0.5" placeholder="kg" aria-label="الوزن المستهدف بالكيلو" title="الوزن المستهدف">
      <button class="btn sm" type="submit">زيد التمرين</button>
    </form>
    <p style="color:var(--mut);font-size:13px;margin:8px 0 0">الخانات: اسم التمرين · المجموعات · التكرارات · الوزن المستهدف بالكيلو</p>
  </div>
  <div class="panel">
    <h3>تطور أوزان ${esc(m.name.split(" ")[0])}</h3>
    <p class="hint">آخر وزن سجلو العضو في كل تمرين، باش تعرف واش تزاد ليه الحمل ولا لا.</p>
    ${lastWeights.length?lastWeights.map(x=>{
      const all=weightsFor(m,x.n),best=Math.max(...all.map(w=>w.kg));
      return `<div class="row-item"><div class="grow"><b><bdi>${esc(x.n)}</bdi></b>
        <span>آخر تسجيل <span class="num">${fmtD(x.w.date)}</span> · <span class="num">${all.length}</span> تسجيلات</span></div>
        <span class="chip green">آخر وزن <span class="num">${x.w.kg} kg</span></span>
        <span class="chip amber">الأحسن <span class="num">${best} kg</span></span></div>`}).join("")
    :'<p style="color:var(--mut)">هاد العضو ما سجل حتى وزن بعد.</p>'}
  </div>`;
}
function ownerApplyTemplate(i){if(!ownerOnly())return;
  const m=ownerProgMember(),k=TEMPLATE_KEYS[i];
  m.program=WEEK_TEMPLATES[k]();save();queueOwnerProgram(m);renderOwner();vibrate([30,40,60]);
  toast("تطبق برنامج "+k+" على "+m.name+" بوحدو ✓");
}
function ownerSaveEx(i){if(!ownerOnly())return;
  const m=ownerProgMember(),e=dayEx(m,ownerDay)[i];if(!e)return;
  const name=$("oe-name-"+i).value.trim();if(!name){toast("اسم التمرين ما يقدرش يكون خاوي");return}
  e.name=name;
  e.sets=Math.max(1,+$("oe-sets-"+i).value||e.sets);
  e.reps=Math.max(1,+$("oe-reps-"+i).value||e.reps);
  e.kg=Math.max(0,parseFloat($("oe-kg-"+i).value)||0);
  save();queueOwnerProgram(m);renderOwner();vibrate([30,40,60]);
  toast("تبدل "+e.name+" عند "+m.name+" — غادي يبان ليه في البرنامج ديالو ✓");
}
function ownerDelEx(i){if(!ownerOnly())return;
  const m=ownerProgMember(),e=dayEx(m,ownerDay)[i];
  dayEx(m,ownerDay).splice(i,1);save();queueOwnerProgram(m);renderOwner();vibrate(25);
  toast("تحذف "+(e?e.name:"التمرين")+" من برنامج "+m.name);
}
function ownerClearDay(){if(!ownerOnly())return;
  const m=ownerProgMember();m.program[ownerDay]=[];save();queueOwnerProgram(m);renderOwner();vibrate(25);
  toast(dayOf(ownerDay).ar+" ولا نهار راحة عند "+m.name);
}
function ownerAddEx(ev){
  ev.preventDefault();if(!ownerOnly())return false;
  const m=ownerProgMember();
  const name=$("oeNewName").value.trim();if(!name)return false;
  dayEx(m,ownerDay).push(EX(name,+$("oeNewSets").value,+$("oeNewReps").value,parseFloat($("oeNewKg").value)||0));
  save();queueOwnerProgram(m);renderOwner();vibrate([30,40,60]);
  toast("تزاد "+name+" في "+dayOf(ownerDay).en+" عند "+m.name+" بوحدو ✓");
  return false;
}
function memberActions(m){
  return `<div style="display:flex;gap:6px;flex-wrap:wrap">
    <a class="wa" href="${waLink(m)}" target="_blank" rel="noopener"></a>
    <button class="mini-btn" onclick="showEnrollCode('${m.id}')">كود الربط QR</button>
    <button class="mini-btn" onclick="openMemberProgram('${m.id}')"> البرنامج ديالو</button>
    <button class="mini-btn" onclick="confirmCashRenew('${m.id}',false)">تخلص كاش — جدد</button>
    <button class="mini-btn" onclick="toggleFreeze('${m.id}')">${m.frozen?"فك التجميد":"تجميد "}</button>
    <button class="mini-btn" onclick="memberForm('${m.id}')">تعديل</button>
    <button class="mini-btn danger" onclick="delMember('${m.id}')">حذف</button></div>`;
}
function filterMembers(q){if(!ownerOnly())return;
  q=q.trim();
  $("memberList").innerHTML=S.members.filter(m=>!q||m.name.includes(q)||m.phone.includes(q))
    .map(m=>memberRow(m,memberActions(m))).join("")||'<p style="color:var(--mut)">ما لقينا حتى عضو بهاد البحث.</p>';
}
function toggleFreeze(id){if(!ownerOnly())return;const m=S.members.find(x=>x.id===id);m.frozen=!m.frozen;save();renderOwner();vibrate(25);
  toast(m.frozen?"تجمد اشتراك "+m.name+" ":"تفك تجميد "+m.name+" ✓")}
function delMember(id){if(!ownerOnly())return;
  const m=S.members.find(x=>x.id===id);
  openModal(`<h3>حذف ${esc(m.name)}؟</h3><p style="color:var(--mut)">غادي يتحذف العضو وكود QR ديالو نهائياً. هاد العملية ما كترجعش.</p>
    <div style="display:flex;gap:10px;margin-top:20px"><button class="btn" style="flex:1" onclick="confirmDel('${id}')">آه، حذف</button>
    <button class="btn ghost" style="flex:1" onclick="closeModal()">لا، خليه</button></div>`);
}
function confirmDel(id){if(!ownerOnly())return;S.members=S.members.filter(x=>x.id!==id);if(S.me>=S.members.length)S.me=0;save();closeModal();renderOwner();vibrate([60,50,60]);toast("تحذف العضو")}
/* The enrolment code carries the member's QR secret to their phone,
   once. It is shown only here, on demand, in the owner panel. */
function showEnrollCode(id){if(!ownerOnly())return;
  const m=S.members.find(x=>x.id===id);if(!m)return;
  if(!m.qrSecret){m.qrSecret=genQrSecret();save()}
  const code=enrollCodeFor(m);
  openModal(`<h3>كود الربط — ${esc(m.name)}</h3>
    <p style="color:var(--mut);line-height:1.9">صيفط هاد الكود لـ${esc(m.name.split(" ")[0])} في واتساب. غادي يدخلو مرة وحدة في «فضاء العضو» في تلفونو، ومن تمّا QR ديالو غادي يتعرف عليه في الباب. الكود سري بحال كلمة السر: إلا وصل لشي واحد آخر يقدر يدخل بسميتو، فما يشاركوش.</p>
    <div class="field"><label>كود الربط</label>
      <input class="enroll-code" id="enrollCodeOut" readonly value="${esc(code)}" onclick="this.select()" aria-label="كود الربط"></div>
    <div style="display:flex;gap:10px;flex-wrap:wrap">
      <button class="btn" style="flex:1" onclick="copyEnrollCode()">انسخ الكود</button>
      <a class="wa" style="flex:1;justify-content:center" target="_blank" rel="noopener"
         href="https://wa.me/212${m.phone.replace(/^0/,"").replace(/\D/g,"")}?text=${encodeURIComponent("مرحباً "+m.name.split(" ")[0]+"، هادا كود الربط ديالك في Star Fitness ★ حل الموقع، دخل لفضاء العضو، ودخلو مرة وحدة باش QR ديالك يتسكاني في الباب: "+code+" — ما تشاركوش مع حتى واحد.")}">صيفط في واتساب</a>
    </div>
    <button class="btn ghost" style="width:100%;margin-top:10px" onclick="closeModal()">ساليت</button>`);
}
async function copyEnrollCode(){
  const input=$("enrollCodeOut");if(!input)return;
  input.select();
  try{await navigator.clipboard.writeText(input.value);toast("تنسخ كود الربط ✓")}
  catch(e){document.execCommand&&document.execCommand("copy");toast("الكود مظلل — انسخو بيدك")}
  vibrate(25);
}
function memberForm(id){if(!ownerOnly())return;
  const m=id?S.members.find(x=>x.id===id):null;
  openModal(`<h3>${m?"تعديل "+esc(m.name):"عضو جديد ★"}</h3>
    <form id="mForm">
      <div class="field"><label>الاسم الكامل</label><input id="fName" required value="${m?esc(m.name):""}" placeholder="مثال: محمد العلوي"></div>
      <div class="field"><label>نمرة واتساب</label><input id="fPhone" required dir="ltr" style="text-align:left" value="${m?esc(m.phone):""}" placeholder="06xxxxxxxx"></div>
      <div class="field"><label>العرض</label><select id="fPlan">${S.prices.map(p=>`<option ${m&&m.plan===p.name?"selected":""}>${esc(p.name)}</option>`).join("")}</select></div>
      ${m?"":'<div class="field"><label>مدة الاشتراك (أيام)</label><input id="fDays" type="number" value="30" min="1" max="365"></div>'}
      <p style="color:var(--mut);font-size:14px;margin:2px 0 16px"> الخصوصية: ما كنطلبوش وما كنخزنوش تصويرة العضو. التسجيل غير بالاسم والنمرة، والدخول بكود QR في تلفونك.</p>
      <button class="btn" style="width:100%" type="submit">${m?"حفظ التعديل":"سجل العضو وصيفط ليه الرابط"}</button>
    </form>`);
  $("mForm").addEventListener("submit",e=>{e.preventDefault();if(!ownerOnly())return;
    if(m){m.name=$("fName").value.trim();m.phone=$("fPhone").value.trim();m.plan=$("fPlan").value;save();closeModal();renderOwner();toast("تعدل العضو ✓")}
    else{
      const nm={id:genMemberId(),name:$("fName").value.trim(),phone:$("fPhone").value.trim(),
        plan:$("fPlan").value,expiry:now()+ (+$("fDays").value)*DAY,frozen:false,joined:now(),qrSecret:genUniqueQrSecret(),
        program:WEEK_TEMPLATES[TEMPLATE_KEYS[0]](),weights:[],bodyWeights:[]};
      S.members.unshift(nm);
      const price=S.prices.find(p=>p.name===nm.plan);
      S.payments.unshift({id:"p"+now(),member:nm.name,amount:price?price.amount:250,date:now(),method:"كاش"});
      save();closeModal();renderOwner();vibrate([40,50,90]);burst(innerWidth/2,innerHeight*.5);
      openModal(`<h3>تسجل ${esc(nm.name)} ★</h3>
        <p style="color:var(--mut);line-height:1.9">صيفط ليه في واتساب الرابط وكود الربط. غادي يدخل الكود مرة وحدة في فضاء العضو في تلفونو، ومن تمّا QR ديالو غادي يتسكاني في الباب. الكود سري: ما يشاركوش مع حتى واحد.</p>
        <div class="field"><label>كود الربط ديال ${esc(nm.name)}</label>
          <input class="enroll-code" readonly value="${esc(enrollCodeFor(nm))}" onclick="this.select()" aria-label="كود الربط"></div>
        <a class="wa" style="width:100%;justify-content:center;padding:15px" target="_blank" rel="noopener"
           href="https://wa.me/212${nm.phone.replace(/^0/,"").replace(/\D/g,"")}?text=${encodeURIComponent("مرحباً "+nm.name.split(" ")[0]+"، مرحباً بيك في Star Fitness ★ الاشتراك ديالك خدام حتى "+fmtD(nm.expiry)+". باش QR ديالك يتسكاني في الباب، حل الموقع، دخل لفضاء العضو، ودخل هاد كود الربط مرة وحدة: "+enrollCodeFor(nm)+" — ما تشاركوش مع حتى واحد.")}">صيفط في واتساب </a>
        <button class="btn ghost" style="width:100%;margin-top:10px" onclick="closeModal()">ساليت</button>`);
    }});
}
function deleteTip(i){if(!ownerOnly())return;S.tips.splice(i,1);save();renderOwner();toast("تحذفات النصيحة")}
function deleteClass(i){if(!ownerOnly())return;S.classes.splice(i,1);save();renderOwner();toast("تحذفات الحصة")}
function confirmResetDemo(){if(!ownerOnly())return;S=seed();save();closeModal();renderOwner();renderHome();toast("رجعات البيانات من الأول ★")}
function savePrices(){if(!ownerOnly())return;
  S.prices.forEach((p,i)=>p.amount=Math.max(0,+$("price"+i).value||p.amount));
  save();renderHome();vibrate([30,40,60]);toast("تحفظات الأثمنة — بانت في الواجهة ✓");
}
function addTip(){if(!ownerOnly())return;
  const t=$("tipTitle").value.trim(),b=$("tipBody").value.trim();
  if(!t||!b){toast("عمر العنوان والنصيحة بجوج");return}
  S.tips.unshift({title:t,body:b});save();renderOwner();vibrate([30,40,60]);toast("تنشرات النصيحة عند الأعضاء ✓");
}
function exportCSV(kind){if(!ownerOnly())return;
  let rows;
  if(kind==="members")rows=[["الاسم","الهاتف","العرض","تاريخ الانتهاء","الأيام الباقية","الحالة"],
    ...S.members.map(m=>[m.name,m.phone,m.plan,fmtD(m.expiry),daysLeft(m),m.frozen?"مجمد":daysLeft(m)>0?"نشيط":"سالا"])];
  else rows=[["العضو","المبلغ (درهم)","التاريخ","الطريقة"],...S.payments.map(p=>[p.member,p.amount,fmtD(p.date),p.method])];
  const csv="﻿"+rows.map(r=>r.map(c=>`"${String(c).replace(/"/g,'""')}"`).join(",")).join("\n");
  const a=document.createElement("a");
  a.href=URL.createObjectURL(new Blob([csv],{type:"text/csv;charset=utf-8"}));
  a.download="star-fitness-"+kind+".csv";a.click();URL.revokeObjectURL(a.href);
  vibrate(25);toast("تنزلات النسخة الاحتياطية CSV");
}
function resetDemo(){if(!ownerOnly())return;
  openModal(`<h3>إعادة تعيين البيانات؟</h3><p style="color:var(--mut)">غادي ترجع البيانات كيفما كانت في الأول.</p>
    <div style="display:flex;gap:10px;margin-top:20px"><button class="btn" style="flex:1" onclick="confirmResetDemo()">آه، عاود</button>
    <button class="btn ghost" style="flex:1" onclick="closeModal()">لا</button></div>`);
}


/* Isolate Latin tokens and numbers inside Arabic text so punctuation,
   times and prices never detach or reverse. */
(function(){
  const re=/(\d{2}\/\d{2}\/\d{4}|\d{1,2}:\d{2}(?:\s*[–-]\s*\d{1,2}:\d{2})?|\d+\/\d+|Gmail|Spam|Promotions|Boxing|QR|CSV|\d+(?:[.,]\d+)?)/g;
  let busy=false;
  function fix(root){
    if(busy)return;busy=true;
    const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>{
      if(!n.nodeValue||!re.test(n.nodeValue))return NodeFilter.FILTER_REJECT;
      re.lastIndex=0;
      const p=n.parentElement;
      if(!p||p.closest("script,style,bdi,textarea,input,select,option"))return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT}});
    const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
    nodes.forEach(n=>{
      const frag=document.createDocumentFragment();let last=0,m;re.lastIndex=0;
      while((m=re.exec(n.nodeValue))){
        let before=n.nodeValue.slice(last,m.index);
        if(before&&/[\u0600-\u06FF]$/.test(before))before+=" ";
        frag.appendChild(document.createTextNode(before));
        const b=document.createElement("bdi");b.textContent=m[0];frag.appendChild(b);
        last=m.index+m[0].length;
        if(last<n.nodeValue.length&&/^[\u0600-\u06FF]/.test(n.nodeValue.slice(last))){
          frag.appendChild(document.createTextNode(" "));
        }
      }
      frag.appendChild(document.createTextNode(n.nodeValue.slice(last)));
      n.parentNode.replaceChild(frag,n);
    });
    busy=false;
  }
  fix(document.body);
  new MutationObserver(()=>fix(document.body)).observe(document.body,{childList:true,subtree:true,characterData:true});
})();

/* ================= init ================= */
renderHome();observeReveals();initAuth();
document.querySelectorAll('[data-v="home"]').forEach(b=>b.classList.add("on"));


/* ================= IRONVERSE — Digital Twin =================
   Interactive 3D twin of the gym, walked in first person at eye
   height like a person on the floor — no free camera, no flying.
   Every area is its own walled room with a door: entrance/reception,
   warm-up hall, corridor, boxing hall, upstairs cardio + showers/
   lockers, basement machines + strength. Clickable equipment with
   target muscles, occupancy estimate by time of day (preview model
   until QR door data is connected). */
(function(){
"use strict";
var $=function(id){return document.getElementById(id)};
var reduced=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- equipment catalogue ---------- */
var EQ=[
{id:"treadmill",name:"أجهزة الجري",en:"TREADMILL",zone:"الأرضي — بلاصة التسخين في اليمين",short:"التسخين",cat:["cardio","legs"],units:4,pop:.95,pos:[10.4, 3.2, 0],ry:-1.571,r:4.4,pose:"run",view:[6.8, 3.2, 0, -1.571],
 offs:[[-3.9,0],[-1.3,0],[1.3,0],[3.9,0]],muscles:["quads","calves","glutes","heart"],muscleAr:["الفخذ الأمامي","السمانة","الأرداف","القلب والتحمل"],
 desc:"في اليمين ملي كتدخل من الباب، بلاصة التسخين. جري ولا مشي سريع بانحدار قابل للتعديل. أحسن بداية للتسخين ولا حصة كارديو كاملة لحرق الدهون.",tip:"ابدأ بـ5 دقائق مشي، وزيد السرعة بالتدريج. الانحدار الخفيف كيخدم الأرداف والسمانة كتر.",alt:"bike",sets:"20–40 دقيقة"},
{id:"bike",name:"الدراجات الثابتة",en:"SPIN BIKE",zone:"الطابق العلوي — بلاصة الكارديو في اليسار",short:"الفوق",cat:["cardio","legs"],units:3,pop:.7,pos:[-6.8, -4.6, 3.4],ry:0,r:3.0,pose:"bike",view:[-5.2, -1.9, 3.4, -0.12],
 offs:[[-2,0],[0,0],[2,0]],muscles:["quads","hamstrings","calves","heart"],muscleAr:["الفخذ الأمامي","الفخذ الخلفي","السمانة","القلب والتحمل"],
 desc:"في بلاصة الكارديو في الطابق العلوي، حدا الدوش والخزانات. كارديو بلا ضغط على الركب. المقاومة كتتبدل من خفيفة للتسخين حتى ثقيلة لحصة قوية.",tip:"عدّل الكرسي حتى تكون الركبة مثنية شوية في أسفل الدواسة، وحافظ على إيقاع ثابت.",alt:"treadmill",sets:"15–30 دقيقة"},
{id:"bench",name:"بنش برس",en:"BENCH PRESS",zone:"القبو — بلاصة الحديد",short:"القبو",cat:["chest","arms"],units:2,pop:1,pos:[-7.0, -2.8, -3.6],ry:0,r:3.0,pose:"bench",view:[-7.0, -0.2, -3.6, 0],
 offs:[[-1.7,0],[1.7,0]],muscles:["chest","shoulders","triceps"],muscleAr:["الصدر","الكتف الأمامي","الترايسبس"],
 desc:"التمرين الأساسي لبناء الصدر والقوة ديال الجزء العلوي كامل، بالبار والأوزان الحرة.",tip:"رجليك ثابتين في الأرض، ظهرك مشدود، والبار كينزل لوسط الصدر. خدم مع صاحبك في الأوزان الثقيلة.",alt:"pecdeck",sets:"4 مجموعات × 8–12"},
{id:"dumbbell",name:"الأوزان الحرة",en:"DUMBBELLS",zone:"القبو — الأوزان الحرة قدام الجداريات الكبيرة",short:"القبو",cat:["arms","chest","back"],units:6,pop:.85,pos:[-7.5, -7.0, -3.6],ry:0,r:3.2,pose:"stand",view:[-7.5, -4.6, -3.6, 0],
 offs:[[-2.6,.9],[-1.6,.9],[-.5,.9],[.6,.9],[1.7,.9],[2.7,.9]],muscles:["biceps","shoulders","forearms","chest"],muscleAr:["البايسبس","الأكتاف","الساعد","الصدر"],
 desc:"صف كامل ديال الدمبلز من الخفيف حتى الثقيل: بايسبس، أكتاف، صدر، وظهر — كلشي بوزن حر.",tip:"اختر وزن تقدر تكمل بيه آخر تكرار بصعوبة وبشكل صحيح، ماشي وزن كيهزك هو.",alt:"cable",sets:"3–4 مجموعات × 10–15"},
{id:"lat",name:"سحب الظهر",en:"LAT PULLDOWN",zone:"القبو — صف الماكينات",short:"القبو",cat:["back","arms"],units:2,pop:.9,pos:[-1.2, -6.7, -3.6],ry:0,r:2.8,pose:"sit",view:[-1.2, -3.9, -3.6, 0],
 offs:[[-1.4,0],[1.4,0]],muscles:["lats","biceps","traps"],muscleAr:["الظهر العريض","البايسبس","الترابيس"],
 desc:"كيبني عرض الظهر وكيعطي شكل V. البديل المثالي للعقلة للمبتدئين والمتقدمين بجوج.",tip:"اسحب البار لأعلى الصدر واعصر لوحي الكتف، وما تخليش الوزن يجرك لفوق في الرجوع.",alt:"cali",sets:"4 مجموعات × 10–12"},
{id:"cable",name:"الكابل كروس",en:"CABLE CROSSOVER",zone:"القبو — صف الماكينات",short:"القبو",cat:["chest","arms","back"],units:1,pop:.75,pos:[7.8, -6.5, -3.6],ry:0,r:2.6,pose:"stand",view:[7.8, -3.7, -3.6, 0],
 offs:[[0,.9]],muscles:["chest","shoulders","triceps","biceps"],muscleAr:["الصدر","الأكتاف","الترايسبس","البايسبس"],
 desc:"جهاز واحد بعشرات التمارين: صدر، ترايسبس، بايسبس، وأكتاف — بتوتر ثابت في الحركة كاملة.",tip:"خطوة صغيرة للقدام، صدرك مفتوح، واعصر العضلة ثانية وحدة في آخر كل تكرار.",alt:"dumbbell",sets:"3 مجموعات × 12–15"},
{id:"pecdeck",name:"جهاز الصدر",en:"PEC DECK",zone:"القبو — صف الماكينات",short:"القبو",cat:["chest"],units:1,pop:.65,pos:[10.9, -2.6, -3.6],ry:-1.571,r:1.9,pose:"sit",view:[8.4, -2.6, -3.6, -1.571],
 offs:[[0,.4]],muscles:["chest","shoulders"],muscleAr:["الصدر","الكتف الأمامي"],
 desc:"كيعزل عضلة الصدر بلا ما تحتاج توازن البار — مثالي باش تسالي حصة الصدر بعصر كامل.",tip:"ظهرك لاصق في الكرسي، واجمع يديك قدامك ببطء واعصر الصدر في الوسط.",alt:"bench",sets:"3 مجموعات × 12–15"},
{id:"squat",name:"سكوات راك",en:"SQUAT RACK",zone:"القبو — بلاصة القوة",short:"القبو",cat:["legs"],units:2,pop:.95,pos:[-9.2, 1.6, -3.6],ry:1.571,r:3.2,pose:"squat",view:[-5.9, 1.6, -3.6, 1.571],
 offs:[[-1.9,0],[1.9,0]],muscles:["quads","glutes","hamstrings","abs"],muscleAr:["الفخذ الأمامي","الأرداف","الفخذ الخلفي","البطن والثبات"],
 desc:"ملك تمارين الرجلين: قوة، حجم، وثبات للجسم كامل داخل راك آمن بقضبان حماية.",tip:"صدرك مرفوع، ركبك في اتجاه صباع رجليك، وانزل حتى يولي الفخذ موازي للأرض.",alt:"legpress",sets:"4 مجموعات × 6–10"},
{id:"legpress",name:"دفع الرجلين",en:"LEG PRESS",zone:"القبو — بلاصة القوة",short:"القبو",cat:["legs"],units:2,pop:.8,pos:[-3.2, 2.6, -3.6],ry:0,r:3.0,pose:"legpress",view:[-3.2, 5.6, -3.6, 0],
 offs:[[-1.5,0],[1.5,0]],muscles:["quads","glutes","hamstrings"],muscleAr:["الفخذ الأمامي","الأرداف","الفخذ الخلفي"],
 desc:"أوزان ثقيلة للرجلين بلا ضغط على أسفل الظهر. بلاصة الرجلين في المنصة كتبدل العضلة المستهدفة.",tip:"ما تقفلش ركبك في الأعلى، وخلي أسفل ظهرك لاصق في الكرسي طوال الحركة.",alt:"squat",sets:"4 مجموعات × 10–12"},
{id:"deadlift",name:"منصة الديدليفت",en:"DEADLIFT PLATFORM",zone:"القبو — بلاصة القوة",short:"القبو",cat:["back","legs"],units:2,pop:.7,pos:[2.4, 3.6, -3.6],ry:0,r:2.9,pose:"deadlift",view:[2.4, 6.6, -3.6, 0],
 offs:[[-1.3,0],[1.3,0]],muscles:["glutes","hamstrings","lats","traps","forearms"],muscleAr:["الأرداف","الفخذ الخلفي","الظهر","الترابيس","الساعد والقبضة"],
 desc:"أقوى تمرين للجسم كامل: ظهر، أرداف، ورجلين في حركة وحدة على منصة مخصصة.",tip:"ظهرك مستقيم، البار قريب من ساقيك، وادفع الأرض برجليك ماشي تجر بظهرك.",alt:"squat",sets:"4 مجموعات × 5–8"},
{id:"boxing",name:"أكياس الملاكمة",en:"BOXING BAGS",zone:"قاعة البوكس — الطابيات والأكياس",short:"البوكس",cat:["boxing","cardio"],units:3,pop:.8,pos:[-18, -6.4, 0],ry:0,r:4.2,pose:"punch",view:[-18, -2.2, 0, 0],
 offs:[[-3.4,0],[0,0],[3.4,0]],muscles:["shoulders","abs","calves","heart"],muscleAr:["الأكتاف","البطن والخصر","السمانة","القلب والتحمل"],
 desc:"في قاعة البوكس على الطابيات، قدام المرايات والزاج. أكياس ثقيلة للملاكمة والكونكيدو: قوة، سرعة، وتحمل — وحصص مؤطرة للصغار والكبار.",tip:"يديك ديما حدا وجهك، دور من الخصر مع كل ضربة، وابقى خفيف على صباع رجليك.",alt:"cali",sets:"جولات 3 دقائق"},
{id:"cali",name:"فضاء الكاليستينيكس",en:"CALISTHENICS RIG",zone:"القبو — وزن الجسم",short:"القبو",cat:["back","arms","boxing"],units:3,pop:.6,pos:[8.2, 3.0, -3.6],ry:0,r:3.0,pose:"pullup",view:[8.2, 6.0, -3.6, 0],
 offs:[[-1.7,0],[0,0],[1.7,0]],muscles:["lats","biceps","abs","shoulders"],muscleAr:["الظهر العريض","البايسبس","البطن","الأكتاف"],
 desc:"عقلة، ديبس، وتمرين بوزن الجسم كامل: قوة حقيقية وتحكم في الجسم بلا ماكينات.",tip:"ابدأ بمساعدة ولا نزول بطيء إلا كانت العقلة الكاملة صعيبة، وزيد تكرار كل أسبوع.",alt:"lat",sets:"4 مجموعات × أقصى تكرار"}
];
var byId={};EQ.forEach(function(e){byId[e.id]=e});

/* ---------- occupancy model ---------- */
var CURVE=[.12,.28,.42,.35,.22,.16,.18,.26,.24,.30,.44,.66,.90,.95,.80,.52,.24]; /* 06..22 */
var CAP=48;
function fracAt(mins){
  var h=Math.max(6,Math.min(22,mins/60)),i=Math.floor(h)-6,f=h-Math.floor(h);
  if(i>=CURVE.length-1)return CURVE[CURVE.length-1];
  return CURVE[i]+(CURVE[i+1]-CURVE[i])*f;
}
function hash(s){var x=2166136261;for(var i=0;i<s.length;i++){x^=s.charCodeAt(i);x=Math.imul(x,16777619)}return ((x>>>0)%10000)/10000}
var state={live:true,mins:0,people:0,frac:0,sel:"treadmill",filter:"all",status:{}};
function computeSim(mins){
  var bucket=Math.floor(mins/20),frac=fracAt(mins);
  var noise=(hash("people"+bucket)-.5)*.07;
  state.frac=Math.max(.03,Math.min(.98,frac+noise));
  state.people=Math.max(2,Math.round(CAP*state.frac));
  EQ.forEach(function(e){
    var p=Math.max(0,Math.min(.97,state.frac*e.pop*1.12));
    var exp=p*e.units,base=Math.floor(exp),extra=hash(e.id+bucket)<(exp-base)?1:0;
    var busy=Math.min(e.units,base+extra);
    if(state.frac<.2&&busy===e.units&&e.units>1)busy=e.units-1;
    var st=busy===0?"free":(busy>=e.units?"busy":"part");
    var wait=st==="busy"?Math.round(5+hash("w"+e.id+bucket)*9):0;
    state.status[e.id]={busy:busy,free:e.units-busy,st:st,wait:wait};
  });
}
function fmtClock(mins){var h=Math.floor(mins/60),m=Math.floor(mins%60);return (h<10?"0":"")+h+":"+(m<10?"0":"")+m}
function statusText(e){
  var s=state.status[e.id];if(!s)return"";
  if(s.st==="free")return e.units>1?"خاوي — "+s.free+" من "+e.units+" بلايص متاحة":"خاوي — تقدر تبدا دابا";
  if(s.st==="part")return "باقية "+(s.free===1?"بلاصة وحدة":s.free+" بلايص")+" من "+e.units;
  return "مشغول كامل — الانتظار التقديري "+s.wait+" دقائق";
}
function statusShort(e){var s=state.status[e.id];return s.st==="free"?"خاوي دابا":s.st==="part"?"باقية بلاصة":"مشغول"}

/* ---------- muscle diagram ---------- */
function muscleSVG(active){
  function F(k){return active.indexOf(k)>=0?"#f0c800":"#2e2e35"}
  function S(k){return active.indexOf(k)>=0?"#ffe27a":"#4a4a52"}
  function el(k,shape){return shape.replace("FILL",F(k)).replace("STR",S(k))}
  var h='<svg class="muscle-svg" viewBox="0 0 130 124" role="img" aria-label="العضلات المستهدفة">';
  /* front */
  h+='<circle cx="30" cy="10" r="7" fill="#26262c" stroke="#4a4a52"/>';
  h+='<path d="M18 20 Q30 15 42 20 L40 58 Q30 63 20 58 Z" fill="#222228" stroke="#4a4a52"/>';
  h+=el("shoulders",'<circle cx="15" cy="24" r="6" fill="FILL" stroke="STR"/>');
  h+=el("shoulders",'<circle cx="45" cy="24" r="6" fill="FILL" stroke="STR"/>');
  h+=el("chest",'<ellipse cx="24" cy="31" rx="7" ry="5" fill="FILL" stroke="STR"/>');
  h+=el("chest",'<ellipse cx="36" cy="31" rx="7" ry="5" fill="FILL" stroke="STR"/>');
  if(active.indexOf("heart")>=0)h+='<circle cx="30" cy="31" r="4" fill="#e10600" stroke="#ffb3ae"/>';
  h+=el("biceps",'<ellipse cx="12" cy="39" rx="4.5" ry="8" fill="FILL" stroke="STR" transform="rotate(8 12 39)"/>');
  h+=el("biceps",'<ellipse cx="48" cy="39" rx="4.5" ry="8" fill="FILL" stroke="STR" transform="rotate(-8 48 39)"/>');
  h+=el("forearms",'<ellipse cx="10" cy="55" rx="3.5" ry="8" fill="FILL" stroke="STR" transform="rotate(6 10 55)"/>');
  h+=el("forearms",'<ellipse cx="50" cy="55" rx="3.5" ry="8" fill="FILL" stroke="STR" transform="rotate(-6 50 55)"/>');
  h+=el("abs",'<rect x="24" y="40" width="12" height="17" rx="3" fill="FILL" stroke="STR"/>');
  h+=el("quads",'<ellipse cx="23" cy="75" rx="6" ry="13" fill="FILL" stroke="STR"/>');
  h+=el("quads",'<ellipse cx="37" cy="75" rx="6" ry="13" fill="FILL" stroke="STR"/>');
  h+=el("calves",'<ellipse cx="23" cy="101" rx="4.5" ry="10" fill="FILL" stroke="STR"/>');
  h+=el("calves",'<ellipse cx="37" cy="101" rx="4.5" ry="10" fill="FILL" stroke="STR"/>');
  h+='<text x="30" y="121" text-anchor="middle">من القدام</text>';
  /* back */
  h+='<circle cx="100" cy="10" r="7" fill="#26262c" stroke="#4a4a52"/>';
  h+='<path d="M88 20 Q100 15 112 20 L110 58 Q100 63 90 58 Z" fill="#222228" stroke="#4a4a52"/>';
  h+=el("traps",'<path d="M90 20 L110 20 L100 34 Z" fill="FILL" stroke="STR"/>');
  h+=el("lats",'<path d="M89 30 L98 36 L95 56 L90 52 Z" fill="FILL" stroke="STR"/>');
  h+=el("lats",'<path d="M111 30 L102 36 L105 56 L110 52 Z" fill="FILL" stroke="STR"/>');
  h+=el("shoulders",'<circle cx="85" cy="24" r="6" fill="FILL" stroke="STR"/>');
  h+=el("shoulders",'<circle cx="115" cy="24" r="6" fill="FILL" stroke="STR"/>');
  h+=el("triceps",'<ellipse cx="82" cy="39" rx="4.5" ry="8" fill="FILL" stroke="STR" transform="rotate(8 82 39)"/>');
  h+=el("triceps",'<ellipse cx="118" cy="39" rx="4.5" ry="8" fill="FILL" stroke="STR" transform="rotate(-8 118 39)"/>');
  h+=el("forearms",'<ellipse cx="80" cy="55" rx="3.5" ry="8" fill="FILL" stroke="STR" transform="rotate(6 80 55)"/>');
  h+=el("forearms",'<ellipse cx="120" cy="55" rx="3.5" ry="8" fill="FILL" stroke="STR" transform="rotate(-6 120 55)"/>');
  h+=el("glutes",'<ellipse cx="94" cy="63" rx="6" ry="5.5" fill="FILL" stroke="STR"/>');
  h+=el("glutes",'<ellipse cx="106" cy="63" rx="6" ry="5.5" fill="FILL" stroke="STR"/>');
  h+=el("hamstrings",'<ellipse cx="93" cy="80" rx="5.5" ry="11" fill="FILL" stroke="STR"/>');
  h+=el("hamstrings",'<ellipse cx="107" cy="80" rx="5.5" ry="11" fill="FILL" stroke="STR"/>');
  h+=el("calves",'<ellipse cx="93" cy="103" rx="4.5" ry="9" fill="FILL" stroke="STR"/>');
  h+=el("calves",'<ellipse cx="107" cy="103" rx="4.5" ry="9" fill="FILL" stroke="STR"/>');
  h+='<text x="100" y="121" text-anchor="middle">من الخلف</text></svg>';
  return h;
}

/* ---------- UI rendering ---------- */
function renderStats(){
  var freeUnits=0,total=0,busyEq=0;
  EQ.forEach(function(e){var s=state.status[e.id];freeUnits+=s.free;total+=e.units;if(s.st==="busy")busyEq++});
  var pct=Math.round(state.frac*100);
  var mood=pct<35?"الصالة خاوية — أحسن وقت للتمرين":pct<65?"ازدحام متوسط — غادي تلقى بلاصتك":"وقت الذروة — الصبر شوية على الأجهزة";
  $("ironStats").innerHTML=
   '<div class="iron-stat"><b>'+state.people+' <small>شخص</small></b><span>داخل الصالة '+(state.live?"دابا":"في "+fmtClock(state.mins))+' — تقدير</span></div>'
  +'<div class="iron-stat"><b>'+pct+'<small>%</small></b><span>'+mood+'</span><div class="iron-bar"><i style="width:'+pct+'%"></i></div></div>'
  +'<div class="iron-stat"><b>'+freeUnits+' <small>من '+total+'</small></b><span>بلاصة تمرين خاوية في هاد اللحظة</span></div>'
  +'<div class="iron-stat"><b>3 <small>مستويات</small></b><span>أرضي + طابق علوي + قبو، قاعة بوكس، وفضاء خارجي</span></div>';
  $("ironClock").textContent=fmtClock(state.mins);
  var chip=$("ironLiveChip");
  chip.classList.toggle("preview",!state.live);
  $("ironLiveTxt").textContent=state.live?("تقدير مباشر · "+fmtClock(state.mins)):("معاينة · "+fmtClock(state.mins));
  $("ironNowBtn").style.visibility=state.live?"hidden":"visible";
}
function renderPanel(){
  var e=byId[state.sel],s=state.status[e.id],alt=byId[e.alt];
  $("ironPanel").innerHTML=
   '<div class="zone-line"><span class="chip red">'+e.zone+'</span><span class="chip">'+e.sets+'</span></div>'
  +'<h3>'+e.name+'</h3><div class="en-name">'+e.en+'</div>'
  +'<div class="iron-status '+s.st+'"><span class="dot"></span><div><b>'+statusShort(e)+'</b><span>'+statusText(e)+'</span></div></div>'
  +'<p class="iron-desc">'+e.desc+'</p>'
  +'<h4>العضلات المستهدفة</h4><div class="muscle-wrap">'+muscleSVG(e.muscles)
  +'<div class="muscle-chips">'+e.muscleAr.map(function(m){return '<span class="chip">'+m+'</span>'}).join("")+'</div></div>'
  +'<h4>نصيحة الشكل الصحيح</h4><div class="iron-tip">'+e.tip+'</div>'
  +'<div class="actions"><button type="button" class="btn" onclick="ironEnter()">⛶ دخل وامشِ عندو برجليك</button>'
  +'<button type="button" class="btn ghost" onclick="ironSelect(\''+alt.id+'\')">البديل: '+alt.name+'</button></div>';
  var chip=$("ironSelChip");
  if(chip){chip.hidden=false;chip.innerHTML="<b>"+e.name+"</b> · "+statusShort(e)+" · "+e.zone}
}
var FILTERS=[["all","الكل"],["free","خاوي دابا"],["chest","الصدر"],["back","الظهر"],["legs","الرجلين"],["arms","الذراعين"],["cardio","الكارديو"],["boxing","الملاكمة"]];
function renderFilters(){
  $("ironFilters").innerHTML=FILTERS.map(function(f){
    return '<button type="button" class="'+(state.filter===f[0]?"on":"")+'" aria-pressed="'+(state.filter===f[0])+'" onclick="ironFilter(\''+f[0]+'\')">'+f[1]+'</button>';
  }).join("");
}
function renderGrid(){
  var list=EQ.filter(function(e){
    if(state.filter==="all")return true;
    if(state.filter==="free")return state.status[e.id].st!=="busy";
    return e.cat.indexOf(state.filter)>=0;
  });
  $("ironEqGrid").innerHTML=list.length?list.map(function(e){
    var s=state.status[e.id];
    return '<button type="button" class="iron-eq'+(state.sel===e.id?" sel":"")+'" onclick="ironSelect(\''+e.id+'\')">'
    +'<span class="top"><span><h4>'+e.name+'</h4><span class="en">'+e.en+'</span></span><span class="chip">'+(e.short||e.zone)+'</span></span>'
    +'<p>'+e.muscleAr.slice(0,3).join(" · ")+'</p>'
    +'<span class="foot"><span class="st-pill '+s.st+'"><i></i>'+statusShort(e)+(e.units>1?" · "+s.free+"/"+e.units:"")+'</span><span class="go3d">شوف التفاصيل ←</span></span></button>';
  }).join(""):'<p class="sub">ما كاين حتى جهاز خاوي في هاد الوقت — جرّب وقت آخر من الشريط الفوق.</p>';
}
function renderChart(){
  var selH=Math.floor(state.mins/60);
  $("ironChart").innerHTML=CURVE.map(function(f,i){
    var h=6+i,cls=f<.35?"low":f<.75?"mid":"high";
    return '<button type="button" class="'+(h===selH?"sel":"")+'" aria-label="معاينة الساعة '+h+'" onclick="ironPreviewHour('+h+')">'
    +'<span class="bar '+cls+'" style="height:'+Math.round(14+f*86)+'%"></span><span class="hr">'+(h<10?"0":"")+h+'</span></button>';
  }).join("");
  $("ironQuiet").innerHTML=
   '<div class="q"><b dir="ltr">10:00 — 13:00</b><span>أخلى فترة: الأجهزة كاملة تقريباً خاوية، بلا انتظار.</span></div>'
  +'<div class="q"><b dir="ltr">14:00 — 15:30</b><span>هدوء مزيان قبل زحام العشية — وقت مثالي للرجلين.</span></div>'
  +'<div class="q peak"><b dir="ltr">18:00 — 20:00</b><span>وقت الذروة: الصالة عامرة والأجهزة المطلوبة كتستنى.</span></div>';
}
function renderMarkers(){
  $("ironMarkers").innerHTML=EQ.map(function(e){
    var s=state.status[e.id];
    return '<button type="button" class="iron-marker '+s.st+(state.sel===e.id?" sel":"")+'" data-mk="'+e.id+'" aria-label="'+e.name+' — '+statusShort(e)+'" onclick="ironSelect(\''+e.id+'\')"><span class="tag">'+e.name+' · '+statusShort(e)+'</span><span class="pin"></span></button>';
  }).join("");
}
function updateSim(mins){
  state.mins=mins;computeSim(mins);
  renderStats();renderPanel();renderGrid();renderChart();renderMarkers();
  if(window.__iron3d)window.__iron3d.syncStatus();
}
window.ironFilter=function(f){state.filter=f;renderFilters();renderGrid()};
window.ironPreviewHour=function(h){state.live=false;$("ironSlider").value=h*60;updateSim(h*60)};
window.ironNow=function(){state.live=true;var d=new Date();var m=d.getHours()*60+d.getMinutes();$("ironSlider").value=Math.max(360,Math.min(1320,m));updateSim(m)};
window.ironSelect=function(id){
  state.sel=id;renderPanel();renderGrid();renderMarkers();
  if(window.__iron3d)window.__iron3d.select(id);
};

/* ================= 3D scene — first-person walkthrough =================
   The gym as described by its member, divided into walled rooms
   with doors between them (never one open hall): glass facade three
   garages wide with a small door into the entrance/reception room
   (supplements cabinet + owner desk on the left); the warm-up hall
   with treadmills on the right behind its own wall and door; a
   corridor with stairs up to the cardio room and the showers +
   lockers room, a turn left through the boxing hall door (mats,
   bags, mirrors, glass, walls all round), and a descent to the
   basement machines hall and strength room (giant murals of famous
   boxers on the walls instead of mirrors). You walk inside at eye
   height like a person on the floor, from the entrance, through
   the doors yourself — arrow keys / WASD on PC, dual analog sticks
   on a phone, drag to look. The 3D only runs in fullscreen with
   the phone rotated to landscape. No free camera, no flying, no
   choosing a destination to jump to. */
var inited=false,active=false,api=null,gateOpen=false;
/* ---- mandatory gate: the 3D runs ONLY in fullscreen, and on a
   phone only rotated to landscape (width > height). Leaving
   fullscreen or rotating back to portrait covers the stage again
   and pauses the walk. Where the browser has no element
   fullscreen at all (iPhone Safari), landscape alone opens it. */
function fsElement(){return document.fullscreenElement||document.webkitFullscreenElement||null}
function fsSupported(){
  var el=document.documentElement;
  return !!(el.requestFullscreen||el.webkitRequestFullscreen);
}
function lockLandscape(){
  try{
    if(screen.orientation&&screen.orientation.lock){
      var r=screen.orientation.lock("landscape");
      if(r&&r.catch)r.catch(function(){});
    }
  }catch(e){}
}
function gateMsg(t){
  var m=$("gateMsg");if(!m)return;
  m.hidden=!t;m.textContent=t||"";
}
function updateGate(){
  var fs=!!fsElement(),land=window.innerWidth>window.innerHeight;
  var fsOk=fs||!fsSupported();
  gateOpen=!!(fsOk&&land);
  var gate=$("ironGate");if(gate)gate.classList.toggle("gone",gateOpen);
  var fc=$("gateFsCheck"),lc=$("gateLandCheck");
  if(fc){
    fc.classList.toggle("ok",fsOk);
    fc.querySelector(".gc-state").textContent=fsOk?"✓":"✕";
    $("gateFsTxt").textContent=fs?"راك في Full Screen — الشاشة كاملة"
      :fsSupported()?"باقي ما دخلتيش Full Screen"
      :"هاد المتصفح ما كيدعمش Full Screen — العرض بوحدو كافي هنا";
  }
  if(lc){
    lc.classList.toggle("ok",land);
    lc.querySelector(".gc-state").textContent=land?"✓":"✕";
    $("gateLandTxt").textContent=land?"الشاشة بالعرض — مزيان"
      :"قلّب التليفون: العرض خاصو يكون كبر من الطول";
  }
  var btn=$("ironEnterBtn");
  if(btn)btn.textContent=!fs&&fsSupported()?"⛶ دخل Full Screen وامشِ في الصالة"
    :!land?"▭ قلّب التليفون بالعرض باش تدخل":"امشِ في الصالة";
  var exit=$("ironExitBtn");if(exit)exit.hidden=!fs;
  if(gateOpen){
    gateMsg("");
    if(active){
      try{init3D()}catch(err){
        var l=$("ironLoading");
        if(l)l.innerHTML="<div><b>تعذر تحميل العرض ثلاثي الأبعاد</b><span>الأجهزة والحالة ديالها باينة في اللائحة لتحت</span></div>";
      }
      if(api)api.refresh();
    }
  }else if(api)api.stopInput();
}
window.ironEnter=function(){
  var stage=$("ironStage");
  stage.scrollIntoView({behavior:reduced?"auto":"smooth",block:"center"});
  if(fsElement()){lockLandscape();updateGate();return}
  var req=stage.requestFullscreen||stage.webkitRequestFullscreen;
  if(!req){
    gateMsg("هاد المتصفح ما كيدعمش Full Screen للصفحة. قلّب التليفون بالعرض وغادي تفتح الجولة، ولا جرّب Chrome في PC ولا في التليفون.");
    updateGate();return;
  }
  function done(){lockLandscape();updateGate()}
  function fail(){
    gateMsg("المتصفح ما خلاناش ندخلو Full Screen من هنا. حل الصفحة في Chrome، واضغط على الزر من جديد.");
    updateGate();
  }
  try{
    var pr=req.call(stage,{navigationUI:"hide"});
    if(pr&&pr.then)pr.then(done).catch(function(){
      try{
        var pr2=req.call(stage);
        if(pr2&&pr2.then)pr2.then(done).catch(fail);else setTimeout(done,60);
      }catch(e){fail()}
    });
    else setTimeout(done,60);
  }catch(e){
    try{
      var pr3=req.call(stage);
      if(pr3&&pr3.then)pr3.then(done).catch(fail);else setTimeout(done,60);
    }catch(e2){fail()}
  }
};
window.ironExit=function(){
  try{if(screen.orientation&&screen.orientation.unlock)screen.orientation.unlock()}catch(e){}
  var ex=document.exitFullscreen||document.webkitExitFullscreen;
  if(ex){try{var r=ex.call(document);if(r&&r.catch)r.catch(function(){})}catch(e){}}
  setTimeout(updateGate,80);
};
document.addEventListener("fullscreenchange",updateGate);
document.addEventListener("webkitfullscreenchange",updateGate);
window.addEventListener("resize",updateGate);
window.addEventListener("orientationchange",function(){setTimeout(updateGate,60)});
window.ironReset=function(){if(api)api.reset()};
window.ironZoom=function(f){if(api)api.zoom(f)};

function init3D(){
  if(inited||!window.THREE)return;
  inited=true;
  var stage=$("ironStage"),canvas=$("ironCanvas");
  var renderer,softwarePre=false;
  try{
    var tc=document.createElement("canvas"),tg=tc.getContext("webgl2")||tc.getContext("webgl");
    var td=tg&&tg.getExtension("WEBGL_debug_renderer_info");
    softwarePre=!!(td&&/swiftshader|llvmpipe|software/i.test(String(tg.getParameter(td.UNMASKED_RENDERER_WEBGL))));
  }catch(e){}
  try{renderer=new THREE.WebGLRenderer({canvas:canvas,antialias:!softwarePre})}catch(err){
    $("ironLoading").innerHTML="<div><b>المتصفح ما دعمش 3D</b><span>الأجهزة والحالة ديالها باينة في اللائحة لتحت</span></div>";return;
  }
  var gl=renderer.getContext(),dbg=gl.getExtension("WEBGL_debug_renderer_info");
  var gpuName=dbg?String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL)):"";
  var software=/swiftshader|llvmpipe|software/i.test(gpuName);
  renderer.setPixelRatio(software?.4:Math.min(window.devicePixelRatio||1,2));
  renderer.shadowMap.enabled=!software;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
  renderer.shadowMap.autoUpdate=false;
  renderer.outputColorSpace=THREE.SRGBColorSpace;
  renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.18;
  var scene=new THREE.Scene();
  scene.background=new THREE.Color(0x14120f);
  scene.fog=new THREE.Fog(0x14120f,55,130);
  var camera=new THREE.PerspectiveCamera(70,1,.08,220);
  camera.rotation.order="YXZ";
  if(!software&&THREE.RoomEnvironment){
    var pmrem=new THREE.PMREMGenerator(renderer);
    scene.environment=pmrem.fromScene(new THREE.RoomEnvironment(),.04).texture;
  }

  /* ---------- lights ---------- */
  scene.add(new THREE.HemisphereLight(0xfff2df,0x3a332a,1.0));
  scene.add(new THREE.AmbientLight(0xffe9c9,.38));
  var sun=new THREE.DirectionalLight(0xfff1d8,2.7);
  sun.position.set(20,30,38);sun.castShadow=true;
  sun.shadow.mapSize.set(2048,2048);
  sun.shadow.camera.left=-34;sun.shadow.camera.right=34;
  sun.shadow.camera.top=30;sun.shadow.camera.bottom=-30;
  sun.shadow.camera.near=4;sun.shadow.camera.far=110;sun.shadow.bias=-.0002;sun.shadow.normalBias=.035;
  sun.target.position.set(-6,0,-2);scene.add(sun);scene.add(sun.target);
  function point(x,y,z,i,d,c){
    var L=new THREE.PointLight(c||0xffe6bd,i,d||26,1.85);L.position.set(x,y,z);scene.add(L);return L;
  }
  /* keep the light count low: many point lights break software renderers */
  point(-3,5.9,6,88,34);point(9.2,5.6,3.4,60,26);point(-2,2.85,-3.6,46,27);
  point(-18,4.2,-2,70,32);point(-6.4,6.25,-4.4,52,27);point(5.6,6.25,-4.4,56,29);
  point(0,-.75,-3.6,80,34);point(0,-.75,5.6,80,34);

  /* ---------- procedural textures ---------- */
  function canvasTex(w,h,draw,rx,ry){
    var c=document.createElement("canvas");c.width=w;c.height=h;draw(c.getContext("2d"),w,h);
    var t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=16;
    if(rx){t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry||rx)}
    return t;
  }
  function speckle(g,w,h,n,cols,s){
    for(var i=0;i<n;i++){g.fillStyle=cols[(Math.random()*cols.length)|0];
      g.fillRect(Math.random()*w,Math.random()*h,s||2,s||2)}
  }
  var rubberTex=canvasTex(512,512,function(g,w,h){
    g.fillStyle="#34353a";g.fillRect(0,0,w,h);
    speckle(g,w,h,9000,["rgba(255,255,255,.06)","rgba(255,255,255,.03)","rgba(240,200,0,.05)","rgba(0,0,0,.35)"],2);
    g.strokeStyle="rgba(0,0,0,.55)";g.lineWidth=4;
    g.strokeRect(0,0,w/2,h/2);g.strokeRect(w/2,0,w/2,h/2);g.strokeRect(0,h/2,w/2,h/2);g.strokeRect(w/2,h/2,w/2,h/2);
    g.strokeStyle="rgba(255,255,255,.06)";g.lineWidth=1.5;
    g.strokeRect(4,4,w/2-8,h/2-8);g.strokeRect(w/2+4,4,w/2-8,h/2-8);
  },18,14);
  var concreteTex=canvasTex(512,512,function(g,w,h){
    g.fillStyle="#655d51";g.fillRect(0,0,w,h);
    for(var i=0;i<70;i++){var x=Math.random()*w,y=Math.random()*h,r=30+Math.random()*110;
      var gr=g.createRadialGradient(x,y,0,x,y,r);
      gr.addColorStop(0,Math.random()<.5?"rgba(255,240,210,.05)":"rgba(0,0,0,.13)");
      gr.addColorStop(1,"rgba(0,0,0,0)");g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2)}
    speckle(g,w,h,5000,["rgba(255,255,255,.04)","rgba(0,0,0,.16)"],2);
    g.strokeStyle="rgba(0,0,0,.4)";g.lineWidth=3;
    g.beginPath();g.moveTo(0,h/2);g.lineTo(w,h/2);g.moveTo(w/2,0);g.lineTo(w/2,h);g.stroke();
  },6,2);
  var tileTex=canvasTex(512,512,function(g,w,h){
    g.fillStyle="#c9c0b2";g.fillRect(0,0,w,h);
    speckle(g,w,h,2600,["rgba(120,105,85,.12)","rgba(255,255,255,.14)"],2);
    g.strokeStyle="#8f8678";g.lineWidth=4;
    for(var i=0;i<=4;i++){g.beginPath();g.moveTo(i*w/4,0);g.lineTo(i*w/4,h);g.stroke();
      g.beginPath();g.moveTo(0,i*h/4);g.lineTo(w,i*h/4);g.stroke()}
  },5,2);
  var woodTex=canvasTex(512,256,function(g,w,h){
    g.fillStyle="#6e4f30";g.fillRect(0,0,w,h);
    for(var y=0;y<h;y+=3){g.strokeStyle="rgba("+(40+Math.random()*50|0)+","+(24+Math.random()*30|0)+",12,.45)";
      g.lineWidth=1+Math.random()*2;g.beginPath();g.moveTo(0,y);
      for(var x=0;x<=w;x+=32)g.lineTo(x,y+Math.sin(x*.02+y)*2.4);g.stroke()}
    g.fillStyle="rgba(0,0,0,.35)";g.fillRect(0,0,w,3);g.fillRect(0,h/2,w,3);
  },2,1);
  var leatherTex=canvasTex(256,256,function(g,w,h){
    g.fillStyle="#33333a";g.fillRect(0,0,w,h);
    speckle(g,w,h,9000,["rgba(255,255,255,.055)","rgba(0,0,0,.32)","rgba(180,150,90,.05)"],2);
    g.strokeStyle="rgba(240,200,0,.5)";g.lineWidth=2;g.setLineDash([7,5]);
    g.strokeRect(14,14,w-28,h-28);g.setLineDash([]);
    g.strokeStyle="rgba(0,0,0,.45)";g.lineWidth=3;g.strokeRect(4,4,w-8,h-8);
  },1,1);
  var plasterTex=canvasTex(512,512,function(g,w,h){
    g.fillStyle="#a89e8c";g.fillRect(0,0,w,h);
    for(var i=0;i<60;i++){var x=Math.random()*w,y=Math.random()*h,r=40+Math.random()*120;
      var gr=g.createRadialGradient(x,y,0,x,y,r);
      gr.addColorStop(0,Math.random()<.5?"rgba(255,252,244,.10)":"rgba(90,80,64,.08)");
      gr.addColorStop(1,"rgba(0,0,0,0)");g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2)}
    speckle(g,w,h,7000,["rgba(255,255,255,.05)","rgba(70,60,44,.07)"],2);
    g.strokeStyle="rgba(90,80,64,.28)";g.lineWidth=2;
    g.beginPath();g.moveTo(0,h/2);g.lineTo(w,h/2);g.moveTo(w/2,0);g.lineTo(w/2,h);g.stroke();
  },3,1);
  var diamondTex=canvasTex(256,256,function(g,w,h){
    g.fillStyle="#4a4d52";g.fillRect(0,0,w,h);
    g.fillStyle="rgba(255,255,255,.20)";
    for(var r=0;r<8;r++)for(var c=0;c<8;c++){
      var x=c*32+(r%2?16:0),y=r*32;
      g.save();g.translate(x+16,y+16);g.rotate(Math.PI/4);g.fillRect(-9,-3,18,6);g.restore();
    }
    speckle(g,w,h,1500,["rgba(0,0,0,.25)"],2);
  },2,2);
  var tatamiTex=canvasTex(256,256,function(g,w,h){
    g.fillStyle="#2e4356";g.fillRect(0,0,w,h);
    for(var i=0;i<w;i+=4){g.strokeStyle=i%8?"rgba(255,255,255,.045)":"rgba(0,0,0,.16)";
      g.beginPath();g.moveTo(i,0);g.lineTo(i,h);g.stroke()}
    speckle(g,w,h,2500,["rgba(255,255,255,.04)","rgba(0,0,0,.2)"],2);
    g.strokeStyle="rgba(0,0,0,.6)";g.lineWidth=6;g.strokeRect(0,0,w,h);
  },1,1);
  var brushedTex=canvasTex(256,256,function(g,w,h){
    g.fillStyle="#62626c";g.fillRect(0,0,w,h);
    for(var i=0;i<900;i++){var x=Math.random()*w;
      g.strokeStyle=Math.random()<.5?"rgba(255,255,255,.07)":"rgba(0,0,0,.14)";
      g.beginPath();g.moveTo(x,0);g.lineTo(x+(Math.random()-.5)*6,h);g.stroke()}
  },1,1);
  var screenTex=canvasTex(256,160,function(g,w,h){
    g.fillStyle="#0a1016";g.fillRect(0,0,w,h);
    g.strokeStyle="rgba(255,255,255,.13)";for(var i=1;i<5;i++){g.beginPath();g.moveTo(0,h*i/5);g.lineTo(w,h*i/5);g.stroke()}
    g.strokeStyle="#f0c800";g.lineWidth=5;g.beginPath();
    for(var x=0;x<=w;x+=8){var y=h*.62-Math.sin(x*.045)*26-Math.sin(x*.013)*18;x===0?g.moveTo(x,y):g.lineTo(x,y)}
    g.stroke();g.fillStyle="#fff";g.font="900 32px Arial";g.fillText("STAR",16,44);
    g.fillStyle="#00c853";g.beginPath();g.arc(w-30,34,11,0,7);g.fill();
  });
  function signTex(lines,bg,fg,sub){
    return canvasTex(1024,256,function(g,w,h){
      g.fillStyle=bg;g.fillRect(0,0,w,h);
      g.fillStyle=fg;g.textAlign="center";g.font="900 104px Arial";
      g.fillText(lines,w/2,sub?118:158);
      if(sub){g.fillStyle="#fff";g.font="700 52px Arial";g.fillText(sub,w/2,200)}
    });
  }
  var texLoader=new THREE.TextureLoader();
  function photoTex(url){
    var t=texLoader.load(url,function(){renderer.shadowMap.needsUpdate=true});
    t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=16;return t;
  }

  /* ---------- materials ---------- */
  function std(c,r,m,extra){var o={color:c,roughness:r,metalness:m};if(extra)for(var k in extra)o[k]=extra[k];return new THREE.MeshStandardMaterial(o)}
  var M={
    frame:std(0xffffff,.48,.32,{map:brushedTex}),framePlain:std(0x3d3d45,.5,.35),frame2:std(0x484852,.46,.38),
    chrome:std(0x8f979f,.3,.85),steel:std(0x9aa1a9,.36,.8),
    pad:std(0xffffff,.78,.04,{map:leatherTex}),padGold:std(0x9a7a08,.62,.2),
    belt:std(0x1c1c1f,.96,0),plate:std(0x2b2b30,.5,.45),
    gold:std(0xf0c800,.34,.82),goldEmit:std(0xf0c800,.45,.15,{emissive:0xf0c800,emissiveIntensity:1.35}),
    ledWhite:std(0xffffff,.5,0,{emissive:0xfff3da,emissiveIntensity:2.4}),
    wall:std(0xffffff,.94,.02,{map:concreteTex}),wallDark:std(0x35322e,.96,.02),
    tile:std(0xd8d0c2,.38,.05,{map:tileTex}),
    wood:std(0xffffff,.66,.05,{map:woodTex}),
    floor:std(0xffffff,.95,.02,{map:rubberTex}),
    mirror:std(0xaebfca,.14,.72,{envMapIntensity:1.7,emissive:0x33414a,emissiveIntensity:.5}),
    glass:new THREE.MeshStandardMaterial({color:0xcfe2ea,roughness:.06,metalness:.1,transparent:true,opacity:.27,envMapIntensity:1.6,depthWrite:false,side:THREE.DoubleSide}),
    bag:std(0xffffff,.7,.06,{map:leatherTex}),bagRed:std(0x7e1610,.68,.05,{map:leatherTex}),
    screen:new THREE.MeshStandardMaterial({map:screenTex,emissive:0xffffff,emissiveMap:screenTex,emissiveIntensity:.8,roughness:.4}),
    matBlue:std(0x24384c,.92,0),matGrey:std(0x2c2e33,.92,0),matRed:std(0x8c1d16,.9,0),
    plant:std(0x24502c,.9,0),pot:std(0x1c1c1f,.8,.1),
    white:std(0xf2f0eb,.7,.02),black:std(0x111113,.7,.1),
    plaster:std(0xd9d2c4,.93,.02,{map:plasterTex}),
    wainscot:std(0x232328,.82,.06),
    doorWood:std(0xffffff,.62,.04,{map:woodTex}),
    grip:std(0x17171a,.96,0),
    vinyl:std(0xffffff,.72,.03,{map:leatherTex}),
    diamond:std(0xffffff,.42,.72,{map:diamondTex}),
    tatami:std(0xffffff,.94,0,{map:tatamiTex}),
    tatamiGrey:std(0x9aa0a8,.94,0,{map:tatamiTex}),
    bumperRed:std(0x8c1d16,.78,.04),bumperBlue:std(0x24507e,.78,.04),
    frameYellow:std(0xf5c400,.42,.35),frameRed:std(0xc8102e,.42,.35),
    frameWhite:std(0xf4f4f6,.38,.25),magenta:std(0xc2187a,.55,.1),
    purple:std(0x5b2a86,.6,.08),blueFabric:std(0x2456a6,.88,0),
    blueFabric2:std(0x2f6bc4,.88,0),yellowPaint:std(0xf5c400,.6,.05),
    redPaint:std(0xc8102e,.6,.05),greenPaint:std(0x1e7a46,.6,.05),
    bagBlue:std(0x2456a6,.62,.05),bagYellow:std(0xf5c400,.62,.05),
    bagBlack:std(0x17171a,.68,.05,{map:leatherTex}),
    bumperGold:std(0xc9a400,.78,.04),bumperGreen:std(0x2e5d33,.78,.04)
  };

  /* ---------- helpers / groups ---------- */
  var geoCache={};
  function boxGeo(w,h,d){
    var k=w+"|"+h+"|"+d;
    if(!geoCache[k])geoCache[k]=new THREE.BoxGeometry(w,h,d);
    return geoCache[k];
  }
  function box(parent,w,h,d,mat,x,y,z,ry){
    var m=new THREE.Mesh(boxGeo(w,h,d),mat);
    m.position.set(x||0,y||0,z||0);if(ry)m.rotation.y=ry;
    m.receiveShadow=true;parent.add(m);return m;
  }
  function cyl(parent,r1,r2,h,mat,x,y,z,seg){
    var m=new THREE.Mesh(new THREE.CylinderGeometry(r1,r2,h,seg||18),mat);
    m.position.set(x||0,y||0,z||0);m.receiveShadow=true;parent.add(m);return m;
  }
  function tube(parent,x1,y1,z1,x2,y2,z2,r,mat){
    var a=new THREE.Vector3(x1,y1,z1),b=new THREE.Vector3(x2,y2,z2);
    var len=a.distanceTo(b),m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,len,10),mat);
    m.position.copy(a).add(b).multiplyScalar(.5);
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),b.sub(a).normalize());
    parent.add(m);return m;
  }
  function plane(parent,w,h,mat,x,y,z,ry,rx){
    var m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),mat);
    m.position.set(x||0,y||0,z||0);if(ry)m.rotation.y=ry;if(rx)m.rotation.x=rx;
    m.receiveShadow=true;parent.add(m);return m;
  }
  function rbox(parent,w,h,d,mat,x,y,z,r){
    var geo=THREE.RoundedBoxGeometry?new THREE.RoundedBoxGeometry(w,h,d,3,Math.min(r||.045,Math.min(w,h,d)/2.05))
      :boxGeo(w,h,d);
    var m=new THREE.Mesh(geo,mat);
    m.position.set(x||0,y||0,z||0);m.receiveShadow=true;parent.add(m);return m;
  }
  /* partition walls: every area is its own room. Doors are openings
     with a lintel, frame, threshold and an open leaf flat to the wall.
     Each solid segment registers a collision box in PART_OBST. */
  var PART_OBST=[];
  function wallRun(parent,x1,z1,x2,z2,y0,h){
    var horiz=Math.abs(z2-z1)<.001,len=horiz?Math.abs(x2-x1):Math.abs(z2-z1);
    if(len<.02)return;
    var cx=(x1+x2)/2,cz=(z1+z2)/2,th=.24,low=Math.min(1.12,h);
    var lo=horiz?box(parent,len,low,th,M.wainscot,cx,y0+low/2,cz)
                :box(parent,th,low,len,M.wainscot,cx,y0+low/2,cz);
    lo.castShadow=true;
    if(h>low){
      var up=horiz?box(parent,len,h-low,th,M.plaster,cx,y0+low+(h-low)/2,cz)
                  :box(parent,th,h-low,len,M.plaster,cx,y0+low+(h-low)/2,cz);
      up.castShadow=true;
      var trim=horiz?box(parent,len,.055,th+.035,M.gold,cx,y0+low+.03,cz)
                    :box(parent,th+.035,.055,len,M.gold,cx,y0+low+.03,cz);
      trim.castShadow=false;
    }
    /* pilasters + cornice so every partition reads as a solid
       wall with rhythm, never as empty air */
    if(h>2){
      var cor=horiz?box(parent,len,.15,th+.12,M.framePlain,cx,y0+h-.075,cz)
                   :box(parent,th+.12,.15,len,M.framePlain,cx,y0+h-.075,cz);
      cor.castShadow=false;
      if(y0<1||y0>3){
        var nP=Math.max(1,Math.round(len/3));
        for(var pi=0;pi<=nP;pi++){
          var pa=-len/2+len*pi/nP;
          var pil=horiz?box(parent,.22,h,th+.08,M.wainscot,cx+pa,y0+h/2,cz)
                       :box(parent,th+.08,h,.22,M.wainscot,cx,y0+h/2,cz+pa);
          pil.castShadow=false;
        }
      }
    }
    PART_OBST.push([Math.min(x1,x2)-(horiz?0:th/2),Math.max(x1,x2)+(horiz?0:th/2),
                    Math.min(z1,z2)-(horiz?th/2:0),Math.max(z1,z2)+(horiz?th/2:0),y0,y0+h]);
  }
  function partition(parent,x1,z1,x2,z2,y0,h,doors){
    var horiz=Math.abs(z2-z1)<.001;
    var a0=horiz?x1:z1,a1=horiz?x2:z2,dir=a1>=a0?1:-1;
    doors=(doors||[]).slice().sort(function(d,e){return dir*(d.at-e.at)});
    var cur=a0;
    function seg(b0,b1,yy,hh){
      if(horiz)wallRun(parent,b0,z1,b1,z1,yy,hh);else wallRun(parent,x1,b0,x1,b1,yy,hh);
    }
    doors.forEach(function(d){
      var d0=d.at-dir*d.w/2,d1=d.at+dir*d.w/2,dh=d.h||2.45;
      seg(cur,d0,y0,h);
      if(h>dh)seg(d0,d1,y0+dh,h-dh); /* lintel above the door */
      /* frame posts + header + threshold */
      [d0,d1].forEach(function(at){
        var post=horiz?box(parent,.13,dh,.34,M.framePlain,at,y0+dh/2,z1)
                      :box(parent,.34,dh,.13,M.framePlain,x1,y0+dh/2,at);
        post.castShadow=true;
      });
      var head=horiz?box(parent,d.w+.26,.14,.34,M.framePlain,d.at,y0+dh+.02,z1)
                    :box(parent,.34,.14,d.w+.26,M.framePlain,x1,y0+dh+.02,d.at);
      head.castShadow=true;
      if(horiz)box(parent,d.w,.035,.5,M.gold,d.at,y0+.018,z1);
      else box(parent,.5,.035,d.w,M.gold,x1,y0+.018,d.at);
      /* open leaf, flat against the wall on the leafSide face */
      var side=d.leafSide||1,leafW=Math.min(d.w-.08,1.02);
      var hinge=d0,leafC=hinge-dir*leafW/2,off=side*(.12+.045);
      var leaf=horiz?rbox(parent,leafW,dh-.06,.07,M.doorWood,leafC,y0+(dh-.06)/2,z1+off,.02)
                    :rbox(parent,.07,dh-.06,leafW,M.doorWood,x1+off,y0+(dh-.06)/2,leafC,.02);
      leaf.castShadow=true;
      var win=horiz?box(parent,leafW*.52,.72,.085,M.glass,leafC,y0+dh-.72,z1+off)
                   :box(parent,.085,.72,leafW*.52,M.glass,x1+off,y0+dh-.72,leafC);
      win.castShadow=false;
      var hx=horiz?leafC-dir*(leafW/2-.13):x1+off+side*.09;
      var hz=horiz?z1+off+side*.09:leafC-dir*(leafW/2-.13);
      tube(parent,hx,y0+.92,hz,hx,y0+1.42,hz,.024,M.chrome);
      cur=d1;
    });
    seg(cur,a1,y0,h);
  }
  function wallSign(parent,text,x,y,z,ry,w){
    return signPlane(parent,w||2.6,.58,signTex(text,"#0c0c0e","#f0c800"),x,y,z,ry);
  }
  function castAll(g){
    g.traverse(function(o){
      if(o.isMesh&&o.material!==M.glass&&o.material!==M.screen)o.castShadow=true;
    });
  }
  var BUMPERS=[M.bumperRed,M.bumperBlue,M.bumperGold,M.bumperGreen];
  function barbell(parent,x,y,z,len,plates,ry){
    var g=new THREE.Group();g.position.set(x,y,z);if(ry)g.rotation.y=ry;parent.add(g);
    var bar=cyl(g,.028,.028,len,M.chrome,0,0,0);bar.rotation.z=Math.PI/2;
    [-.42,-.3,.3,.42].forEach(function(kx){
      var kn=cyl(g,.031,.031,.09,M.framePlain,kx,0,0,14);kn.rotation.z=Math.PI/2;
    });
    var ctr=cyl(g,.031,.031,.16,M.framePlain,0,0,0,14);ctr.rotation.z=Math.PI/2;
    [-1,1].forEach(function(s){
      var sleeve=cyl(g,.034,.034,.42,M.steel,s*(len/2-.21),0,0,16);sleeve.rotation.z=Math.PI/2;
      for(var i=0;i<plates;i++){
        var r=.35-i*.05,px=s*(len/2-.14-i*.095);
        var p=cyl(g,r,r,.085,i===0?BUMPERS[(Math.abs(x*3+z)|0)%4]:M.plate,px,0,0,30);
        p.rotation.z=Math.PI/2;
        var rim=new THREE.Mesh(new THREE.TorusGeometry(r-.012,.016,8,34),M.grip);
        rim.position.x=px+(s>0?.045:-.045);rim.rotation.y=Math.PI/2;g.add(rim);
        var hub=cyl(g,.075,.075,.1,M.steel,px,0,0,18);hub.rotation.z=Math.PI/2;
        for(var hh=0;hh<3;hh++){
          var a=hh/3*Math.PI*2+.5;
          var hole=cyl(g,.045,.045,.095,M.grip,px,Math.cos(a)*r*.58,Math.sin(a)*r*.58,12);
          hole.rotation.z=Math.PI/2;
        }
      }
      if(plates>0){
        var collar=cyl(g,.055,.055,.06,M.gold,s*(len/2-.045),0,0,16);
        collar.rotation.z=Math.PI/2;
        box(g,.05,.09,.05,M.gold,s*(len/2-.045),.07,0);
      }
    });
    return g;
  }
  function plant(parent,x,y,z,s){
    var g=new THREE.Group();g.position.set(x,y,z);g.scale.setScalar(s||1);parent.add(g);
    cyl(g,.3,.24,.55,M.pot,0,.28,0,16);
    for(var i=0;i<9;i++){
      var a=i/9*Math.PI*2,leaf=new THREE.Mesh(new THREE.ConeGeometry(.13,1.05,7),M.plant);
      leaf.position.set(Math.cos(a)*.17,.95,Math.sin(a)*.17);
      leaf.rotation.set(Math.sin(a)*.5,0,-Math.cos(a)*.5);g.add(leaf);
    }
    castAll(g);return g;
  }
  function ledBar(parent,x,y,z,len,ry){
    var housing=box(parent,len,.07,.22,M.framePlain,x,y,z,ry);
    var strip=box(parent,len-.15,.03,.13,M.ledWhite,x,y-.05,z,ry);
    return housing;
  }
  function signPlane(parent,w,h,tex,x,y,z,ry){
    var m=plane(parent,w,h,new THREE.MeshStandardMaterial({map:tex,emissive:0xffffff,emissiveMap:tex,emissiveIntensity:.42,roughness:.6}),x,y,z,ry);
    return m;
  }

  var gExt=new THREE.Group(),gFacade=new THREE.Group(),gGround=new THREE.Group(),
      gUpper=new THREE.Group(),gBase=new THREE.Group(),gBox=new THREE.Group(),
      gRoof=new THREE.Group(),gUpperSlab=new THREE.Group(),gGroundSlab=new THREE.Group();
  [gExt,gFacade,gGround,gUpper,gBase,gBox,gRoof,gUpperSlab,gGroundSlab].forEach(function(g){scene.add(g)});

  /* ---------- exterior: street, opposite buildings, sky ---------- */
  (function(){
    var skyTex=canvasTex(64,512,function(g,w,h){
      var gr=g.createLinearGradient(0,0,0,h);
      gr.addColorStop(0,"#7fa8c9");gr.addColorStop(.55,"#c3d5e2");gr.addColorStop(1,"#e8e2d4");
      g.fillStyle=gr;g.fillRect(0,0,w,h);
    });
    var sky=new THREE.Mesh(new THREE.PlaneGeometry(190,64),
      new THREE.MeshBasicMaterial({map:skyTex,fog:false}));
    sky.position.set(-4,20,58);sky.rotation.y=Math.PI;scene.add(sky);
    var skyW=sky.clone();skyW.position.set(-62,20,-2);skyW.rotation.y=Math.PI/2;scene.add(skyW);
    var paveTex=canvasTex(512,512,function(g,w,h){
      g.fillStyle="#8d8a84";g.fillRect(0,0,w,h);
      speckle(g,w,h,6000,["rgba(0,0,0,.14)","rgba(255,255,255,.1)"],2);
      g.strokeStyle="rgba(0,0,0,.45)";g.lineWidth=5;
      g.strokeRect(0,0,w/2,h/2);g.strokeRect(w/2,0,w/2,h/2);g.strokeRect(0,h/2,w/2,h/2);g.strokeRect(w/2,h/2,w/2,h/2);
    },16,4);
    var pave=plane(gExt,90,14,std(0xffffff,.95,0,{map:paveTex}),-4,-.02,17.2,0,-Math.PI/2);
    pave.receiveShadow=true;
    var road=plane(gExt,90,11,std(0x2e2f31,.97,0),-4,-.04,29.5,0,-Math.PI/2);
    for(var i=0;i<12;i++)plane(gExt,3.2,.28,M.white,-38+i*7,-.01,29.5,0,-Math.PI/2);
    plane(gExt,90,30,std(0x7c7a74,.97,0),-4,-.06,-24,0,-Math.PI/2);
    plane(gExt,26,40,std(0x83817b,.97,0),-37,-.05,2,0,-Math.PI/2);
    plane(gExt,30,44,std(0x83817b,.97,0),27,-.05,2,0,-Math.PI/2);
    var winTex=canvasTex(512,512,function(g,w,h){
      g.fillStyle="#a49a8c";g.fillRect(0,0,w,h);
      speckle(g,w,h,3000,["rgba(0,0,0,.1)","rgba(255,255,255,.08)"],2);
      for(var r=0;r<6;r++)for(var c=0;c<7;c++){
        g.fillStyle=Math.random()<.25?"#d8e4ea":"#46545e";
        g.fillRect(28+c*68,30+r*80,44,56);
        g.strokeStyle="#6d6457";g.lineWidth=4;g.strokeRect(28+c*68,30+r*80,44,56);
      }
    },2,1);
    [[-26,13,20,38],[-2,16,24,40],[24,12,20,38]].forEach(function(b){
      var m=box(gExt,b[2],b[1],8,std(0xffffff,.92,0,{map:winTex}),b[0],b[1]/2,b[3]);
      m.castShadow=false;
    });
    [-16,-2,12].forEach(function(x){
      cyl(gExt,.06,.08,5.4,M.framePlain,x,2.7,14.6,10);
      tube(gExt,x,5.4,14.6,x,5.55,16.1,.045,M.framePlain);
      box(gExt,.5,.1,.24,M.ledWhite,x,5.5,16.2);
      plant(gExt,x+2.4,0,11.6,1.15);
    });
  })();

  /* ---------- facade: glass three garages wide + small door ---------- */
  (function(){
    var glassZ=10,H=6.6;
    for(var i=0;i<8;i++){
      var x=-10.5+i*3;
      var p=plane(gFacade,2.92,H,M.glass,x,H/2,glassZ,Math.PI);
      p.castShadow=false;
    }
    for(var j=0;j<=8;j++){
      var mull=box(gFacade,.14,H,.18,M.framePlain,-12+j*3,H/2,glassZ);mull.castShadow=true;
    }
    [0.06,2.75,4.6,H].forEach(function(y){box(gFacade,24.2,.15,.2,M.framePlain,0,y,glassZ)});
    /* printed photos on the glass: people training */
    var prints=[["assets/images/photo-24.jpg",-9],["assets/images/photo-25.jpg",-3],["assets/images/photo-26.jpg",3],["assets/images/photo-27.jpg",9]];
    prints.forEach(function(pr){
      var mat=new THREE.MeshStandardMaterial({map:photoTex(pr[0]),roughness:.55,metalness:.02,transparent:true,opacity:.94,side:THREE.DoubleSide});
      plane(gFacade,2.86,2.62,mat,pr[1],1.38,glassZ-.04,Math.PI);
    });
    /* STAR FITNESS lettering on the glass */
    var decal=canvasTex(2048,300,function(g,w,h){
      g.clearRect(0,0,w,h);
      g.fillStyle="rgba(255,255,255,.96)";g.textAlign="center";
      g.font="900 168px Arial";g.fillText("★ STAR FITNESS",w/2,168);
      g.fillStyle="#f0c800";g.font="700 64px Arial";
      g.fillText("E L E V A T E   ·   A I N   T A O U J D A T E",w/2,262);
    });
    plane(gFacade,15,2.2,new THREE.MeshBasicMaterial({map:decal,transparent:true,side:THREE.DoubleSide,depthWrite:false}),0,5.55,glassZ-.05,Math.PI);
    /* sign band above */
    var band=signTex("★ STAR FITNESS","#0c0c0e","#ffd91a","SF · CROSSFIT · BOXING");
    signPlane(gFacade,13,1.55,band,0,7.55,glassZ+.12,0);
    box(gFacade,13.3,1.75,.24,M.black,0,7.55,glassZ-.02);
    /* small entrance door (left of centre) */
    var door=new THREE.Group();door.position.set(-7,0,glassZ);gFacade.add(door);
    box(door,1.24,2.62,.14,M.framePlain,0,1.31,-.02);
    var leaf=plane(door,1.02,2.42,M.glass,0,1.28,.06,Math.PI);
    box(door,1.06,.1,.06,M.gold,0,2.52,.07);box(door,1.06,.34,.05,M.framePlain,0,.2,.07);
    tube(door,.38,.85,.14,.38,1.55,.14,.028,M.chrome);
    signPlane(door,.86,.3,signTex("الدخول · QR","#0c0c0e","#f0c800"),0,2.86,-.12,Math.PI);
    box(gFacade,2.4,.06,.9,M.matGrey,-7,.03,glassZ-.75);
  })();

  /* ---------- shell: walls, slabs, roof ---------- */
  (function(){
    /* north wall (full height, basement to roof) */
    box(gGround,24.6,10.6,.35,M.wall,0,1.7,-8.18).castShadow=true;
    /* east wall with high windows */
    box(gGround,.35,10.6,18.6,M.wall,12.18,1.7,1).castShadow=true;
    for(var i=0;i<4;i++){
      var win=plane(gGround,3.2,1.5,std(0xbcd2de,.12,.4,{emissive:0x9db8c8,emissiveIntensity:.75}),11.99,5.7,-5.4+i*4.1,-Math.PI/2);
      box(gGround,.08,1.6,.1,M.framePlain,11.97,5.7,-5.4+i*4.1-1.65);
      box(gGround,.08,1.6,.1,M.framePlain,11.97,5.7,-5.4+i*4.1+1.65);
    }
    /* west wall: solid, with ONE narrow door into the boxing hall —
       the hall is walled all round, never open to the other rooms */
    box(gGround,.35,10.6,2.05,M.wall,-12.18,1.7,-7.075).castShadow=true;
    box(gGround,.35,10.6,15.05,M.wall,-12.18,1.7,2.575).castShadow=true;
    box(gGround,.35,4.55,1.1,M.wall,-12.18,4.725,-5.5).castShadow=true; /* lintel over the door */
    [-6.05,-4.95].forEach(function(z){
      var post=box(gGround,.42,2.45,.14,M.framePlain,-12.18,1.225,z);post.castShadow=true;
    });
    box(gGround,.42,.15,1.38,M.framePlain,-12.18,2.5,-5.5);
    box(gGround,.62,.035,1.1,M.gold,-12.18,.018,-5.5);
    /* open door leaf flat against the wall inside the boxing hall */
    var bleaf=rbox(gBox,.07,2.36,1.0,M.doorWood,-12.42,1.18,-6.62,.02);bleaf.castShadow=true;
    box(gBox,.085,.7,.52,M.glass,-12.42,1.78,-6.62);
    tube(gBox,-12.52,.92,-6.28,-12.52,1.42,-6.28,.024,M.chrome);
    signPlane(gGround,2.7,.62,signTex("قاعة البوكس ← BOXING","#0c0c0e","#f0c800"),-11.96,2.95,-5.5,Math.PI/2);
    signPlane(gBox,2.7,.62,signTex("قاعة البوكس · BOXING","#0c0c0e","#f0c800"),-11.96,2.95,-5.5,-Math.PI/2);
    /* basement south + west walls */
    box(gBase,24.6,3.6,.35,M.wall,0,-1.8,10.18);
    box(gBase,.35,3.6,18.6,M.wall,-12.18,-1.8,1);
    /* upper slab (over the north half) with stairwell opening */
    function slabPiece(parent,x1,x2,z1,z2,y,mat,th){
      var m=box(parent,x2-x1,th||.26,z2-z1,mat,(x1+x2)/2,y,(z1+z2)/2);
      m.castShadow=true;return m;
    }
    slabPiece(gUpperSlab,-12,-8.5,-8,-.8,3.27,M.wallDark);
    slabPiece(gUpperSlab,-6.5,12,-8,-.8,3.27,M.wallDark);
    slabPiece(gUpperSlab,-8.5,-6.5,-8,-6,3.27,M.wallDark);
    slabPiece(gUpperSlab,-12,-8.5,-8,-.8,3.415,M.floor,.03);
    slabPiece(gUpperSlab,-6.5,12,-8,-.8,3.415,M.floor,.03);
    slabPiece(gUpperSlab,-8.5,-6.5,-8,-6,3.415,M.floor,.03);
    box(gUpperSlab,24,.13,.14,M.gold,0,3.34,-.78);
    /* ground slab (basement ceiling) with descent opening */
    slabPiece(gGroundSlab,-12,2,-8,10,-.14,M.wallDark);
    slabPiece(gGroundSlab,5,12,-8,10,-.14,M.wallDark);
    slabPiece(gGroundSlab,2,5,-.8,10,-.14,M.wallDark);
    slabPiece(gGroundSlab,-12,2,-8,10,.015,M.floor,.03);
    slabPiece(gGroundSlab,5,12,-8,10,.015,M.floor,.03);
    slabPiece(gGroundSlab,2,5,-.8,10,.015,M.floor,.03);
    /* basement floor */
    box(gBase,24.4,.22,18.4,M.floor,0,-3.72,1);
    /* roof + beams + ducts over the double-height south hall */
    box(gRoof,24.8,.3,18.8,M.wallDark,0,7.15,1).castShadow=true;
    [-4,1,6].forEach(function(z){
      box(gRoof,24.4,.34,.3,M.framePlain,0,6.82,z);
      ledBar(gRoof,-6,6.6,z,9);ledBar(gRoof,6,6.6,z,9);
    });
    var duct=cyl(gRoof,.34,.34,22,M.steel,0,6.45,3.4,16);duct.rotation.z=Math.PI/2;
    var duct2=cyl(gRoof,.26,.26,16,M.steel,-4,6.5,-.5,14);duct2.rotation.x=Math.PI/2;
    /* LED panels under upper slab + basement ceiling */
    [-9,-4,1,6,10].forEach(function(x){ledBar(gGround,x,3.08,-4.4,2.6)});
    [-8,-3,2,7].forEach(function(x){ledBar(gBase,x,-.34,4.5,3.2);ledBar(gBase,x,-.34,-3.5,3.2)});
    var bduct=cyl(gBase,.3,.3,22,M.steel,0,-.55,.6,14);bduct.rotation.z=Math.PI/2;
    /* columns with warm LED strip */
    [[-9.6,4.6,gGround,0,7],[9.6,4.6,gGround,0,7],[-6,.6,gBase,-3.6,0],[6,.6,gBase,-3.6,0]].forEach(function(c){
      var h=c[4]-c[3];
      var col=box(c[2],.48,h,.48,M.wall,c[0],c[3]+h/2,c[1]);col.castShadow=true;
      box(c[2],.05,h-.4,.05,M.goldEmit,c[0]+.26,c[3]+h/2,c[1]+.26);
    });
    /* skirting bands with a gold line on every outer wall, so the
       perimeter of each room is unmistakable while walking */
    wallRun(gGround,-12,-7.9,12,-7.9,0,1.28);          /* north, ground */
    wallRun(gUpper,-12,-7.9,12,-7.9,3.4,1.28);         /* north, upstairs */
    wallRun(gGround,11.9,-8,11.9,10,0,1.28);           /* east, ground */
    wallRun(gUpper,11.9,-8,11.9,-0.95,3.4,1.28);       /* east, upstairs */
    wallRun(gGround,-11.9,-8,-11.9,-6.1,0,1.28);       /* west, boxing door gap */
    wallRun(gGround,-11.9,-4.9,-11.9,10,0,1.28);
    wallRun(gGround,-12,9.88,-7.7,9.88,0,.55);         /* glass facade skirting */
    wallRun(gGround,-6.3,9.88,12,9.88,0,.55);
    wallRun(gBase,11.9,-8,11.9,10,-3.6,1.28);          /* basement east */
    wallRun(gBase,-11.9,-8,-11.9,10,-3.6,1.28);        /* basement west */
    wallRun(gBase,-12,9.88,12,9.88,-3.6,.5);           /* basement south */
    wallRun(gBase,-12,-7.9,12,-7.9,-3.6,.5);           /* basement north */
    wallRun(gBox,-24,-7.9,-12,-7.9,0,.5);              /* boxing north */
    wallRun(gBox,-23.9,-8,-23.9,3,0,.5);               /* boxing west */
    wallRun(gBox,-24,2.9,-14.25,2.9,0,.5);             /* boxing glass, door gap */
    wallRun(gBox,-12.75,2.9,-12,2.9,0,.5);
  })();

  /* ---------- rooms: partition walls with doors ----------
     Entrance/reception (south-west) | warm-up hall (east) |
     corridor (north, stairs + boxing door + descent) |
     upstairs cardio | showers | lockers | basement machines |
     basement strength. No room opens onto another without a door. */
  (function(){
    /* entrance room north wall: doors to the stair hall and corridor */
    partition(gGround,-12,1.9,6.2,1.9,0,7.0,[
      {at:-7.5,w:1.7,h:2.5,leafSide:-1},
      {at:-2.5,w:1.9,h:2.5,leafSide:-1}]);
    wallSign(gGround,"الدروج ↑ الطابق العلوي",-7.5,2.95,2.14,0,3.0);
    wallSign(gGround,"الممر · البوكس والقبو",-2.5,2.95,2.14,0,3.2);
    wallSign(gGround,"الاستقبال والمدخل",-2.5,2.95,1.66,Math.PI,3.0);
    /* warm-up hall west wall (full height south of the upper slab,
       ceiling height under it) with its door from the entrance room */
    partition(gGround,6.2,-8,6.2,-0.8,0,3.3,[]);
    partition(gGround,6.2,-0.8,6.2,10,0,7.0,[{at:7.0,w:1.9,h:2.5,leafSide:1}]);
    wallSign(gGround,"بلاصة التسخين →",5.96,2.95,7.0,-Math.PI/2,2.9);
    wallSign(gGround,"← الاستقبال والمدخل",6.44,2.95,7.0,Math.PI/2,3.0);
    /* warm-up hall north wall */
    partition(gGround,6.2,-1.6,12,-1.6,0,3.3,[]);
    wallSign(gGround,"WARM-UP · التسخين",9.1,2.72,-1.36,0,3.2);
    /* corridor signs toward boxing (north strip) and the descent */
    wallSign(gGround,"← قاعة البوكس",-10.6,2.6,-7.72,0,2.8);
    /* upstairs: cardio room | showers + lockers room, south wall
       closing both rooms (header over the stairwell) */
    partition(gUpper,-0.5,-8,-0.5,-0.95,3.4,3.45,[{at:-2.3,w:1.5,h:2.4,leafSide:1}]);
    wallSign(gUpper,"الدوش والخزانات →",-0.74,6.28,-2.3,-Math.PI/2,3.0);
    wallSign(gUpper,"← الكارديو",-0.26,6.28,-2.3,Math.PI/2,2.4);
    partition(gUpper,-12,-0.95,-8.5,-0.95,3.4,3.45,[]);
    partition(gUpper,-6.5,-0.95,12,-0.95,3.4,3.45,[]);
    partition(gUpper,-8.5,-0.95,-6.5,-0.95,2.62,4.23,[]);
    wallSign(gUpper,"الطابق العلوي ↑",-7.5,3.15,-0.71,0,2.8);
    /* showers room south wall with its door from the lockers room */
    partition(gUpper,-0.5,-6.25,11.3,-6.25,3.4,3.45,[{at:1.2,w:1.3,h:2.4,leafSide:-1}]);
    wallSign(gUpper,"الدوش · SHOWERS",1.2,6.28,-6.01,0,2.9);
    wallSign(gUpper,"الكارديو · CARDIO",-6.5,6.05,-7.72,0,3.6);
    signPlane(gUpper,3.4,.62,signTex("الخزانات · LOCKERS","#0c0c0e","#f0c800"),11.72,6.0,-3.6,-Math.PI/2);
    /* basement: machines hall | strength room, two doors */
    partition(gBase,-12,0.9,12,0.9,-3.6,3.6,[
      {at:-4.5,w:1.9,h:2.45,leafSide:1},
      {at:4.8,w:1.9,h:2.45,leafSide:1}]);
    wallSign(gBase,"بلاصة القوة والأوزان",-4.5,-0.72,0.66,Math.PI,3.4);
    wallSign(gBase,"بلاصة القوة والأوزان",4.8,-0.72,0.66,Math.PI,3.4);
    wallSign(gBase,"الماكينات · MACHINES",4.8,-0.72,1.14,0,3.4);
    /* gold guide lines on the floor: entrance -> corridor door,
       stairs door, warm-up door, boxing door, descent, showers */
    function guide(parent,x1,z1,x2,z2,y){
      var horiz=Math.abs(z2-z1)<.001,len=horiz?Math.abs(x2-x1):Math.abs(z2-z1);
      var g=horiz?box(parent,len,.025,.18,M.goldEmit,(x1+x2)/2,y,(z1+z2)/2)
                 :box(parent,.18,.025,len,M.goldEmit,(x1+x2)/2,y,(z1+z2)/2);
      g.castShadow=false;
    }
    guide(gGround,-2.5,6.6,-2.5,2.2,.02);
    guide(gGround,-7.5,3.4,-2.5,3.4,.02);
    guide(gGround,-7.5,3.4,-7.5,2.2,.02);
    guide(gGround,-2.5,6.6,6.0,6.6,.02);
    guide(gGround,6.0,6.6,6.0,7.0,.02);
    guide(gGround,-2.5,1.6,-2.5,-5.5,.02);
    guide(gGround,-11.8,-5.5,-2.5,-5.5,.02);
    guide(gGround,-2.5,-1.2,1.6,-1.2,.02);
    guide(gUpper,-7.5,-6.9,-1.6,-6.9,3.42);
    guide(gUpper,-1.6,-6.9,-1.6,-2.3,3.42);
    guide(gUpper,-1.6,-2.3,-0.5,-2.3,3.42);
    guide(gUpper,1.2,-2.3,1.2,-6.1,3.42);
    guide(gBase,3.5,-6.9,3.5,-1.0,-3.58);
    guide(gBase,3.5,-1.0,4.8,-1.0,-3.58);
    guide(gBase,4.8,-1.0,4.8,0.9,-3.58);
  })();

  /* ---------- stairs up (to showers/lockers) + descent to basement ---------- */
  function flight(parent,x,zTop,zBot,yTop,yBot,width,guardFrac){
    var steps=18,dz=(zBot-zTop)/steps,dy=(yBot-yTop)/steps;
    for(var i=0;i<steps;i++){
      var s=box(parent,width,.09,Math.abs(dz)+.06,M.framePlain,x,yTop+dy*(i+.5),zTop+dz*(i+.5));
      s.castShadow=true;
      box(parent,width,.035,.05,M.gold,x,yTop+dy*(i+.5)+.05,zTop+dz*(i+.5)+(dz>0?Math.abs(dz)/2:-Math.abs(dz)/2));
      /* closed riser so the flight reads as solid stairs */
      box(parent,width,Math.abs(dy),.04,M.wainscot,x,yTop+dy*(i+.5)-Math.abs(dy)/2,zTop+dz*(i+.5)+(dz>0?Math.abs(dz)/2:-Math.abs(dz)/2));
    }
    var gf=guardFrac==null?1:guardFrac;
    var gz=zTop+(zBot-zTop)*gf,gy=yTop+(yBot-yTop)*gf;
    [-1,1].forEach(function(sd){
      var gx=x+sd*(width/2+.03);
      tube(parent,gx,yTop+1.02,zTop,gx,gy+1.02,gz,.035,M.chrome);
      tube(parent,gx,yTop+.55,zTop,gx,gy+.55,gz,.022,M.chrome);
      var glass=box(parent,.03,.78,Math.hypot(gz-zTop,gy-yTop),M.glass,gx,(yTop+gy)/2+.55,(zTop+gz)/2);
      glass.rotation.x=Math.atan2(-(gy-yTop),Math.abs(gz-zTop))*(gz>zTop?1:-1);
      glass.castShadow=false;
      for(var p=0;p<4;p++){
        var f=p/3*gf;tube(parent,gx,yTop+(yBot-yTop)*f,zTop+(zBot-zTop)*f,gx,yTop+(yBot-yTop)*f+1.02,zTop+(zBot-zTop)*f,.026,M.chrome);
      }
    });
  }
  (function(){
    flight(gGround,-7.5,-6,1.5,3.4,0,1.8);
    /* guard along the upper stairwell edge inside the cardio room */
    tube(gUpper,-6.45,4.42,-6,-6.45,4.42,-.95,.035,M.chrome);
    var gg=box(gUpper,.03,.8,5.05,M.glass,-6.45,3.95,-3.48);gg.castShadow=false;
    /* descent to basement: guards stop short at the bottom so you
       step off into the machines hall */
    flight(gGround,3.5,-.8,-7.8,0,-3.6,2.6,.76);
    signPlane(gGround,2.7,.66,signTex("القبو ↓ الماكينات","#0c0c0e","#f0c800"),3.5,2.7,-.35,0);
    [1.95,5.05].forEach(function(x){
      tube(gGround,x,1.02,-.85,x,1.02,-6.1,.035,M.chrome);
      var p=box(gGround,.03,.8,5.25,M.glass,x,.55,-3.48);p.castShadow=false;
    });
  })();

  /* ---------- entrance: supplements cabinet (left) + owner desk ---------- */
  function supplementTub(parent,x,y,z,label,color){
    var g=new THREE.Group();g.position.set(x,y,z);parent.add(g);
    cyl(g,.105,.105,.3,std(color,.5,.1),0,.15,0,18);
    cyl(g,.11,.11,.05,M.black,0,.325,0,18);
    var lab=canvasTex(256,160,function(c2,w,h){
      c2.fillStyle="#f4f1ea";c2.fillRect(0,0,w,h);
      c2.fillStyle="#111";c2.textAlign="center";c2.font="900 44px Arial";
      c2.fillText(label,w/2,70);
      c2.fillStyle="#c9a400";c2.fillRect(0,92,w,14);
      c2.fillStyle="#555";c2.font="700 30px Arial";c2.fillText("STAR NUTRITION",w/2,140);
    });
    var wrap=new THREE.Mesh(new THREE.CylinderGeometry(.108,.108,.2,18,1,true),
      new THREE.MeshStandardMaterial({map:lab,roughness:.55}));
    wrap.position.y=.15;wrap.rotation.y=Math.PI/2;g.add(wrap);
    return g;
  }
  (function(){
    /* supplements cabinet, immediately left inside the door */
    var cab=new THREE.Group();cab.position.set(-11.62,0,8.55);gGround.add(cab);
    box(cab,.5,2.3,2.1,M.framePlain,0,1.15,0);
    box(cab,.56,.08,2.16,M.gold,0,2.34,0);
    signPlane(cab,1.9,.42,signTex("PROTEIN · CREATINE","#0c0c0e","#f0c800"),.28,2.02,0,Math.PI/2);
    var labels=[["WHEY",0x1c1c1f],["CREATINE",0xc9a400],["BCAA",0x7e1610],["OMEGA 3",0x24425e],["VITAMINS",0x2e5d33]];
    for(var sh=0;sh<3;sh++){
      var y=.42+sh*.52;
      box(cab,.44,.05,1.95,M.wood,.04,y,0);
      box(cab,.03,.03,1.9,M.ledWhite,.27,y+.24,0);
      for(var i=0;i<5;i++){
        var L=labels[(i+sh)%labels.length];
        supplementTub(cab,.1,y+.03,-.78+i*.39,L[0],L[1]);
      }
    }
    castAll(cab);
    /* owner desk, same left side a few metres in */
    var desk=new THREE.Group();desk.position.set(-10.35,0,4.6);gGround.add(desk);
    box(desk,1.15,1.08,2.9,M.framePlain,0,.54,0);
    box(desk,1.3,.08,3.05,M.wood,0,1.12,0);
    box(desk,.06,.72,2.5,M.gold,.6,.58,0);
    signPlane(desk,2.2,.5,signTex("★ STAR FITNESS","#0c0c0e","#f0c800"),.64,.62,0,Math.PI/2);
    var mon=box(desk,.06,.52,.86,M.screen,-.18,1.52,-.7);mon.rotation.y=.5;
    box(desk,.3,.04,.5,M.black,-.05,1.18,-.68);
    box(desk,.42,.03,.3,M.white,.12,1.17,.45);
    cyl(desk,.05,.04,.11,M.gold,.25,1.22,.95,12);
    /* office chair */
    var ch=new THREE.Group();ch.position.set(-11.15,0,4.0);gGround.add(ch);
    box(ch,.55,.09,.55,M.pad,0,.58,0);
    var bk=box(ch,.55,.78,.09,M.pad,0,1.08,-.28);bk.rotation.x=.1;
    cyl(ch,.035,.035,.5,M.chrome,0,.3,0,10);
    for(var ci=0;ci<5;ci++){var a=ci/5*Math.PI*2;
      tube(ch,0,.08,0,Math.cos(a)*.34,.05,Math.sin(a)*.34,.025,M.framePlain)}
    /* logo + clock on west wall, waiting bench, QR pedestal */
    signPlane(gGround,3.4,.85,signTex("★ STAR FITNESS TWO","#101013","#f0c800","ELEVATE"),-11.97,3.6,4.6,Math.PI/2);
    var clock=cyl(gGround,.34,.34,.06,M.white,-11.95,4.9,7.6,28);clock.rotation.z=Math.PI/2;
    tube(gGround,-11.9,4.9,7.6,-11.9,5.12,7.6,.018,M.black);
    tube(gGround,-11.9,4.9,7.6,-11.9,4.82,7.82,.018,M.black);
    box(gGround,.55,.12,2.2,M.wood,-11.3,.48,-0.7);
    box(gGround,.45,.44,.12,M.framePlain,-11.3,.22,-1.6);
    box(gGround,.45,.44,.12,M.framePlain,-11.3,.22,.2);
    var qr=new THREE.Group();qr.position.set(-5.55,0,8.7);gGround.add(qr);
    box(qr,.34,1.12,.34,M.framePlain,0,.56,0);
    box(qr,.4,.06,.4,M.goldEmit,0,1.15,0);
    var qscr=box(qr,.5,.38,.05,M.screen,0,1.42,-.05);qscr.rotation.x=-.25;
    signPlane(qr,.62,.24,signTex("QR ENTRY","#0c0c0e","#00c853"),0,.82,.19,0);
    castAll(desk);castAll(qr);
    plant(gGround,-11.2,0,9.3,1.25);plant(gGround,11.2,0,9.2,1.25);plant(gGround,-11.2,0,2.65,1.05);
    /* stretch mat area in the entrance room */
    box(gGround,5.4,.045,3.1,M.matGrey,1.2,.035,5.0);
    box(gGround,5.4,.05,.12,M.gold,1.2,.04,3.48);
    [[-.4,4.4],[1.1,5.6],[2.6,4.6]].forEach(function(p){
      var roll=cyl(gGround,.09,.09,.55,std(0x24507e,.85,0),p[0],.14,p[1],14);
      roll.rotation.z=Math.PI/2;roll.castShadow=true;
    });
    for(var kb=0;kb<5;kb++){
      var kg=new THREE.Group();kg.position.set(-.9+kb*.55,.06,6.35);gGround.add(kg);
      var bell=new THREE.Mesh(new THREE.SphereGeometry(.14+kb*.012,16,12),M.plate);
      bell.position.y=.14;bell.scale.y=.92;kg.add(bell);
      var handle=new THREE.Mesh(new THREE.TorusGeometry(.11,.026,8,18,Math.PI),M.framePlain);
      handle.position.y=.26;kg.add(handle);castAll(kg);
    }
    /* TV screens over the treadmills (east wall) */
    [6.2,2.2].forEach(function(z){
      box(gGround,.09,1.05,1.85,M.black,11.94,3.1,z);
      plane(gGround,1.7,.92,M.screen,11.88,3.1,z,-Math.PI/2);
    });
    signPlane(gGround,4.6,.8,signTex("WARM-UP · التسخين","#0c0c0e","#f0c800"),11.96,4.35,4.2,-Math.PI/2);
    /* motivational poster west wall */
    var poster=new THREE.MeshStandardMaterial({map:photoTex("assets/images/photo-28.jpg"),roughness:.6});
    plane(gGround,3.1,2.05,poster,-11.97,2.5,-2.6,Math.PI/2);
    box(gGround,.06,2.17,3.22,M.gold,-12.0,2.5,-2.6);
  })();

  /* ---------- upstairs: showers + lockers, cardio annex on the left ---------- */
  (function(){
    var Y=3.4;
    signPlane(gUpper,2.8,.6,signTex("CARDIO · الكارديو","#0c0c0e","#f0c800"),-6.8,Y+2.85,-7.95,0);
    /* north windows upstairs */
    for(var i=0;i<5;i++){
      plane(gUpper,3.4,1.7,std(0xbcd2de,.12,.4,{emissive:0xa9c2d2,emissiveIntensity:.8}),-9+i*4.5,Y+2.15,-7.98,0);
      box(gUpper,.1,1.8,.08,M.framePlain,-9+i*4.5-1.75,Y+2.15,-7.95);
    }
    /* ellipticals along the west wall (another cardio type) */
    [-6.2,-4.4,-2.6].forEach(function(z){
      var e=new THREE.Group();e.position.set(-11.05,Y,z);e.rotation.y=Math.PI/2;gUpper.add(e);
      box(e,.62,.14,1.7,M.frame,0,.1,0);
      var fly=cyl(e,.34,.34,.12,M.frame2,0,.48,.55,24);fly.rotation.z=Math.PI/2;
      tube(e,-.2,.25,-.6,-.2,1.5,-.72,.04,M.frame2);tube(e,.2,.25,-.6,.2,1.5,-.72,.04,M.frame2);
      var scr=box(e,.55,.4,.05,M.screen,0,1.62,-.74);scr.rotation.x=-.18;
      box(e,.2,.06,.62,M.pad,-.24,.34,.05);box(e,.2,.06,.62,M.pad,.24,.5,-.1);
      tube(e,-.34,1.35,-.7,-.4,.75,-.15,.03,M.chrome);tube(e,.34,1.35,-.7,.4,.75,-.15,.03,M.chrome);
      castAll(e);
    });
    /* lockers: two banks on the east wall with drawn doors */
    var lockerTex=canvasTex(1024,512,function(g,w,h){
      g.fillStyle="#2b2b30";g.fillRect(0,0,w,h);
      for(var r=0;r<2;r++)for(var c=0;c<8;c++){
        var x=14+c*126,y=14+r*248;
        g.fillStyle="#3a3a41";g.fillRect(x,y,112,234);
        g.strokeStyle="#151517";g.lineWidth=5;g.strokeRect(x,y,112,234);
        g.fillStyle="#1d1d21";
        for(var v=0;v<4;v++)g.fillRect(x+22,y+26+v*15,68,7);
        g.fillStyle="#f0c800";g.font="900 34px Arial";g.textAlign="center";
        g.fillText(String(r*8+c+1),x+56,y+150);
        g.fillStyle="#c8ccd2";g.fillRect(x+88,y+168,10,42);
      }
    });
    [ -6.1,-2.9].forEach(function(z){
      box(gUpper,.55,2.15,3.1,M.framePlain,11.55,Y+1.08,z);
      plane(gUpper,3.0,2.05,new THREE.MeshStandardMaterial({map:lockerTex,roughness:.5,metalness:.55}),11.26,Y+1.08,z,-Math.PI/2);
    });
    signPlane(gUpper,3.6,.62,signTex("الخزانات · LOCKERS","#0c0c0e","#f0c800"),11.96,Y+2.62,-4.5,-Math.PI/2);
    /* benches */
    [ -5.6,-3.4].forEach(function(z){
      box(gUpper,.5,.1,2.4,M.wood,9.9,Y+.48,z);
      box(gUpper,.42,.44,.12,M.framePlain,9.9,Y+.22,z-1);
      box(gUpper,.42,.44,.12,M.framePlain,9.9,Y+.22,z+1);
      var towel=box(gUpper,.4,.05,.7,std(0xe8e2d4,.95,0),9.9,Y+.56,z+.5);towel.castShadow=true;
    });
    /* showers along the north wall */
    signPlane(gUpper,3.4,.62,signTex("الدوش · SHOWERS","#0c0c0e","#f0c800"),6,Y+2.95,-7.95,0);
    box(gUpper,9.6,3.1,.14,M.tile,6,Y+1.55,-7.92);
    for(var s2=0;s2<4;s2++){
      var x=2.6+s2*2.3;
      box(gUpper,2.05,.07,1.5,M.tile,x,Y+.035,-7.05);
      var part=box(gUpper,.04,2.15,1.45,M.glass,x-1.05,Y+1.1,-7.05);part.castShadow=false;
      tube(gUpper,x,Y+2.25,-7.85,x,Y+2.25,-7.35,.028,M.chrome);
      var head=cyl(gUpper,.13,.16,.06,M.chrome,x,Y+2.2,-7.3,18);
      cyl(gUpper,.05,.05,.08,M.chrome,x,Y+1.15,-7.82,12).rotation.x=Math.PI/2;
      cyl(gUpper,.16,.16,.025,M.steel,x,Y+.08,-7.05,18);
    }
    var spart=box(gUpper,.04,2.15,1.45,M.glass,11.05,Y+1.1,-7.05);spart.castShadow=false;
    /* sinks + mirrors */
    box(gUpper,6.4,.85,.62,M.tile,5.4,Y+.43,-1.55);
    box(gUpper,6.6,.07,.72,M.white,5.4,Y+.9,-1.55);
    for(var sk=0;sk<4;sk++){
      var sx=2.9+sk*1.65;
      cyl(gUpper,.27,.2,.16,M.white,sx,Y+.97,-1.55,18);
      tube(gUpper,sx,Y+.95,-1.82,sx,Y+1.22,-1.82,.024,M.chrome);
      tube(gUpper,sx,Y+1.22,-1.82,sx,Y+1.22,-1.62,.024,M.chrome);
      plane(gUpper,1.15,1.25,M.mirror,sx,Y+1.85,-1.24,Math.PI);
      box(gUpper,1.2,.05,.05,M.goldEmit,sx,Y+2.52,-1.23);
    }
    plant(gUpper,11.2,Y,-1.5,1.05);
  })();

  /* ---------- boxing hall: mats, mirrors, glass, gear ---------- */
  var fanBlades=null;
  (function(){
    /* mat floor: tatami panels with red border */
    for(var ix=0;ix<5;ix++)for(var iz=0;iz<5;iz++){
      box(gBox,1.96,.06,1.76,(ix+iz)%2?M.tatami:M.tatamiGrey,-22+ix*2,.03,-6.2+iz*1.8);
    }
    box(gBox,10.3,.07,.18,M.matRed,-18,.035,2.35);
    box(gBox,10.3,.07,.18,M.matRed,-18,.035,-7.15);
    /* walls: north + west solid, south glass */
    box(gBox,12.4,4.9,.35,M.wall,-18,2.45,-8.18);
    box(gBox,.35,4.9,11.4,M.wall,-24.18,2.45,-2.5);
    box(gBox,12.4,.3,11.4,M.wallDark,-18,4.95,-2.5).castShadow=true;
    [-6,-2.5,1].forEach(function(z){
      box(gBox,12.2,.3,.28,M.framePlain,-18,4.72,z);
      ledBar(gBox,-21,4.52,z,5);ledBar(gBox,-15,4.52,z,5);
    });
    for(var gi=0;gi<3;gi++){
      var gp=plane(gBox,2.92,4.4,M.glass,-22.5+gi*3,2.2,3,Math.PI);gp.castShadow=false;
      box(gBox,.14,4.5,.18,M.framePlain,-24+gi*3,2.25,3);
    }
    box(gBox,.14,4.5,.18,M.framePlain,-15,2.25,3);
    box(gBox,.14,4.5,.18,M.framePlain,-12,2.25,3);
    /* door in the glass to the outdoor corridor: side panes,
       header pane, frame, threshold, open leaf flat inside */
    [[-14.58,.76],[-12.42,.76]].forEach(function(sp){
      var sgp=plane(gBox,sp[1],4.4,M.glass,sp[0],2.2,3,Math.PI);sgp.castShadow=false;
    });
    var hgp=plane(gBox,1.4,1.9,M.glass,-13.5,3.45,3,Math.PI);hgp.castShadow=false;
    [-14.2,-12.8].forEach(function(px){box(gBox,.13,2.5,.2,M.framePlain,px,1.25,3)});
    box(gBox,1.66,.14,.2,M.framePlain,-13.5,2.52,3);
    box(gBox,1.4,.035,.5,M.gold,-13.5,.018,3);
    var oleaf=rbox(gBox,1.0,2.36,.07,M.doorWood,-14.75,1.18,2.82,.02);oleaf.castShadow=true;
    box(gBox,.52,.7,.085,M.glass,-14.75,1.78,2.82);
    tube(gBox,-14.32,.92,2.72,-14.32,1.42,2.72,.024,M.chrome);
    signPlane(gBox,2.6,.55,signTex("الفضاء الخارجي · OUTDOOR","#0c0c0e","#f0c800"),-13.5,2.95,2.9,Math.PI);
    signPlane(gExt,2.6,.55,signTex("قاعة البوكس · BOXING","#0c0c0e","#f0c800"),-13.5,2.95,3.1,0);
    box(gBox,12.2,.16,.2,M.framePlain,-18,4.45,3);
    box(gBox,12.2,.16,.2,M.framePlain,-18,2.5,3);
    var bdecal=canvasTex(1536,240,function(g,w,h){
      g.clearRect(0,0,w,h);g.fillStyle="rgba(255,255,255,.95)";g.textAlign="center";
      g.font="900 132px Arial";g.fillText("★ BOXING",w/2,150);
    });
    plane(gBox,8,1.25,new THREE.MeshBasicMaterial({map:bdecal,transparent:true,side:THREE.DoubleSide,depthWrite:false}),-18,3.55,2.94,Math.PI);
    /* mirrors all along the north wall + west wall */
    for(var mi=0;mi<6;mi++){
      plane(gBox,1.92,2.3,M.mirror,-22.9+mi*1.98,1.62,-7.98,0);
      box(gBox,.05,2.36,.05,M.gold,-23.88+mi*1.98,1.62,-7.96);
    }
    box(gBox,11.9,.07,.06,M.gold,-18,2.82,-7.96);
    box(gBox,11.9,.07,.06,M.gold,-18,.42,-7.96);
    for(var mj=0;mj<3;mj++){
      plane(gBox,1.92,2.3,M.mirror,-23.98,1.62,-5.6+mj*2.0,Math.PI/2);
    }
    signPlane(gBox,5.2,.85,signTex("قاعة البوكس · BOXING","#0c0c0e","#f0c800"),-18,3.75,-7.96,0);
    /* giant boxing mural on the east wall */
    var mural=new THREE.MeshStandardMaterial({map:photoTex("assets/images/photo-29.jpg"),roughness:.55});
    plane(gBox,5.6,3.15,mural,-12.02,2.35,.2,-Math.PI/2);
    box(gBox,.07,3.3,5.75,M.gold,-11.98,2.35,.2);
    /* glove rack + benches + medicine balls + battle ropes */
    var rack=new THREE.Group();rack.position.set(-12.55,0,-3.4);gBox.add(rack);
    box(rack,.4,1.9,2.6,M.framePlain,0,.95,0);
    for(var sh=0;sh<3;sh++){
      box(rack,.5,.05,2.5,M.wood,-.05,.45+sh*.58,0);
      for(var gv=0;gv<4;gv++){
        [-.09,.09].forEach(function(dz){
          var glove=new THREE.Mesh(new THREE.SphereGeometry(.13,14,12),
            (gv+sh)%2?M.bagRed:M.bag);
          glove.scale.set(.85,1.25,.8);
          glove.position.set(-.28,.62+sh*.58,-.95+gv*.62+dz);
          glove.rotation.z=.25;rack.add(glove);
        });
      }
    }
    castAll(rack);
    box(gBox,.55,.12,3.2,M.wood,-23.4,.48,1.2);
    box(gBox,.45,.44,.12,M.framePlain,-23.4,.22,-.1);
    box(gBox,.45,.44,.12,M.framePlain,-23.4,.22,2.5);
    for(var mb=0;mb<4;mb++){
      var ball=new THREE.Mesh(new THREE.SphereGeometry(.24,18,14),
        std([0x8c1d16,0x24507e,0xc9a400,0x2e5d33][mb],.75,0));
      ball.position.set(-22.6+mb*.62,.27,2.35);ball.castShadow=true;gBox.add(ball);
    }
    [-20.6,-15.4].forEach(function(x){
      for(var rp=0;rp<3;rp++){
        var coil=new THREE.Mesh(new THREE.TorusGeometry(.42-rp*.07,.055,10,30),M.black);
        coil.rotation.x=Math.PI/2;coil.position.set(x,.08+rp*.1,1.9);coil.castShadow=true;gBox.add(coil);
      }
    });
    /* speed bag on east wall */
    var sb=new THREE.Group();sb.position.set(-12.35,2.35,-6.6);gBox.add(sb);
    cyl(sb,.42,.42,.07,M.wood,0,.28,0,22);
    var sbag=new THREE.Mesh(new THREE.SphereGeometry(.15,16,12),M.bagRed);
    sbag.scale.set(.8,1.3,.8);sbag.position.y=-.12;sb.add(sbag);
    tube(sb,0,.24,0,0,.02,0,.02,M.chrome);castAll(sb);
    /* ceiling fan */
    var fan=new THREE.Group();fan.position.set(-18,4.45,-2.5);gBox.add(fan);
    cyl(fan,.05,.05,.5,M.framePlain,0,.25,0,10);
    fanBlades=new THREE.Group();fan.add(fanBlades);
    for(var fb=0;fb<4;fb++){
      var blade=box(fanBlades,1.5,.03,.3,M.framePlain,.85,0,0);
      var holder=new THREE.Group();holder.rotation.y=fb*Math.PI/2;
      fanBlades.remove(blade);holder.add(blade);fanBlades.add(holder);
    }
    plant(gBox,-23.4,0,2.4,1.15);
  })();

  /* ---------- basement iron area: giant boxer murals, no mirrors ---------- */
  (function(){
    var Y=-3.6;
    /* no mirrors in the iron area: giant murals of famous boxers and
       lifters cover the whole north wall instead */
    var northMurals=[["assets/images/photo-30.webp",-8.8],["assets/images/photo-31.jpg",-2.95],["assets/images/photo-32.jpg",2.95],["assets/images/photo-33.jpg",8.8]];
    northMurals.forEach(function(mu){
      var mat=new THREE.MeshStandardMaterial({map:photoTex(mu[0]),roughness:.5});
      plane(gBase,5.7,2.5,mat,mu[1],Y+1.72,-7.97,0);
      box(gBase,5.85,.09,.07,M.gold,mu[1],Y+3.01,-7.95);
      box(gBase,5.85,.09,.07,M.gold,mu[1],Y+.43,-7.95);
      box(gBase,.09,2.66,.07,M.gold,mu[1]-2.9,Y+1.72,-7.95);
      box(gBase,.09,2.66,.07,M.gold,mu[1]+2.9,Y+1.72,-7.95);
    });
    signPlane(gBase,6.4,.8,signTex("الماكينات والأثقال · IRON","#0c0c0e","#f0c800"),-4,Y+3.05,-7.95,0);
    /* giant murals of famous boxers / lifters on the south wall */
    var murals=[["assets/images/photo-34.jpg",-7.6],["assets/images/photo-35.jpg",0],["assets/images/photo-36.jpg",7.6]];
    murals.forEach(function(mu){
      var mat=new THREE.MeshStandardMaterial({map:photoTex(mu[0]),roughness:.5});
      plane(gBase,7.2,2.9,mat,mu[1],Y+1.85,9.96,Math.PI);
      box(gBase,7.35,.09,.07,M.gold,mu[1],Y+3.34,9.94);
      box(gBase,7.35,.09,.07,M.gold,mu[1],Y+.36,9.94);
      box(gBase,.09,3.05,.07,M.gold,mu[1]-3.66,Y+1.85,9.94);
      box(gBase,.09,3.05,.07,M.gold,mu[1]+3.66,Y+1.85,9.94);
    });
    signPlane(gBase,9,.85,signTex("NO EXCUSES ★ STAR FITNESS","#0c0c0e","#f0c800"),0,Y+3.32,9.93,Math.PI);
    /* adjustable benches row + plate tree + kettlebell rack (south) */
    [-4.5,-1.5,1.5,4.5].forEach(function(x){
      var b=new THREE.Group();b.position.set(x,Y,7.9);gBase.add(b);
      box(b,.34,.13,1.35,M.pad,0,.5,0);
      var back=box(b,.34,.13,.8,M.pad,0,.72,-.75);back.rotation.x=-.6;
      box(b,.5,.42,.1,M.frame,0,.21,.55);box(b,.5,.42,.1,M.frame,0,.21,-.55);
      castAll(b);
    });
    var tree=new THREE.Group();tree.position.set(10.9,Y,7.6);gBase.add(tree);
    tube(tree,0,0,0,0,1.5,0,.05,M.frame2);
    [.45,.85,1.25].forEach(function(h,i){
      [-1,1].forEach(function(s){
        tube(tree,0,h,0,s*.42,h,0,.03,M.chrome);
        var p=cyl(tree,.3-i*.05,.3-i*.05,.09,M.plate,s*.34,h,0,24);p.rotation.z=Math.PI/2;
      });
    });
    box(tree,.8,.08,.8,M.frame,0,.04,0);castAll(tree);
    for(var kb=0;kb<6;kb++){
      var kg=new THREE.Group();kg.position.set(-9.8+kb*.6,Y+.05,8.6);gBase.add(kg);
      var bell=new THREE.Mesh(new THREE.SphereGeometry(.15,16,12),M.plate);
      bell.position.y=.15;bell.scale.y=.92;kg.add(bell);
      var hd=new THREE.Mesh(new THREE.TorusGeometry(.11,.026,8,18,Math.PI),M.framePlain);
      hd.position.y=.28;kg.add(hd);castAll(kg);
    }
    /* TV + clock + sanitizer */
    box(gBase,.09,1.0,1.8,M.black,11.94,Y+2.5,-.5);
    plane(gBase,1.65,.88,M.screen,11.88,Y+2.5,-.5,-Math.PI/2);
    var bclock=cyl(gBase,.32,.32,.06,M.white,-11.95,Y+2.7,3,26);bclock.rotation.z=Math.PI/2;
    tube(gBase,-11.9,Y+2.7,3,-11.9,Y+2.9,3,.016,M.black);
    tube(gBase,-11.9,Y+2.7,3,-11.9,Y+2.62,3.2,.016,M.black);
  })();

  /* ---------- real-photo fidelity layer ----------
     Colours, floors and furniture taken from the gym's own photos:
     black/yellow STAR FITNESS sign with red accents, blue sofas with
     wood arms and an oval glass table in reception, yellow/black
     checker mats + ring with red/black ropes + pear bags in boxing,
     light-wood cardio/group floors with yellow pillars, purple/
     magenta cardio accents, grey wood-look tile + low white ceiling
     with recessed lights in the weights basement, and the narrow
     artificial-grass outdoor corridor with a black pull-up/dip frame.
     The rest of each room is completed approximately. */
  (function(){
    function floorTex(base,plank,line,rx,ry){
      return canvasTex(512,512,function(g,w,h){
        g.fillStyle=base;g.fillRect(0,0,w,h);
        for(var y=0;y<h;y+=64){
          g.fillStyle=plank[(y/64)%plank.length];g.fillRect(0,y,w,64);
          for(var i=0;i<46;i++){
            g.strokeStyle="rgba(60,40,20,"+(0.05+Math.random()*.12)+")";
            g.lineWidth=1+Math.random()*1.6;g.beginPath();
            var yy=y+4+Math.random()*56;g.moveTo(0,yy);
            for(var x=0;x<=w;x+=42)g.lineTo(x,yy+Math.sin(x*.03+y)*2);
            g.stroke();
          }
          g.fillStyle=line;g.fillRect(0,y,w,3);
          g.fillRect(((y*7)%w),y,3,64);
        }
        speckle(g,w,h,2600,["rgba(255,255,255,.05)","rgba(0,0,0,.08)"],2);
      },rx,ry);
    }
    var lightWoodMat=std(0xffffff,.62,.03,{map:floorTex("#c8a06a",["#d2ab74","#c39a5f","#cda66d","#bb9057"],"rgba(90,62,32,.55)",4,4)});
    var greyWoodMat=std(0xffffff,.58,.04,{map:floorTex("#66686c",["#6f7175","#5f6165","#686a6e","#585a5e"],"rgba(30,30,34,.6)",5,4)});
    var checkerMat=std(0xffffff,.9,0,{map:canvasTex(256,256,function(g,w,h){
      g.fillStyle="#f5c400";g.fillRect(0,0,w/2,h/2);g.fillRect(w/2,h/2,w/2,h/2);
      g.fillStyle="#141416";g.fillRect(w/2,0,w/2,h/2);g.fillRect(0,h/2,w/2,h/2);
      speckle(g,w,h,5200,["rgba(255,255,255,.07)","rgba(0,0,0,.22)"],2);
      g.strokeStyle="rgba(0,0,0,.65)";g.lineWidth=5;
      g.strokeRect(0,0,w/2,h/2);g.strokeRect(w/2,0,w/2,h/2);
      g.strokeRect(0,h/2,w/2,h/2);g.strokeRect(w/2,h/2,w/2,h/2);
    },20,18)});
    var grassMat=std(0xffffff,.96,0,{map:canvasTex(256,256,function(g,w,h){
      g.fillStyle="#2e7d32";g.fillRect(0,0,w,h);
      for(var i=0;i<9000;i++){
        g.strokeStyle=["#43a047","#1b5e20","#66bb6a","#2e7d32"][(Math.random()*4)|0];
        var x=Math.random()*w,y=Math.random()*h;
        g.beginPath();g.moveTo(x,y);g.lineTo(x+(Math.random()-.5)*3,y-3-Math.random()*4);g.stroke();
      }
    },10,3)});
    var magentaPanelMat=std(0xffffff,.7,.05,{map:canvasTex(512,256,function(g,w,h){
      var cols=["#2a1240","#3d1a5c","#6d1b5e","#241038","#4a2066","#33184d"];
      for(var x=0,i=0;x<w;x+=64,i++){g.fillStyle=cols[i%cols.length];g.fillRect(x,0,64,h)}
      speckle(g,w,h,1800,["rgba(255,255,255,.05)","rgba(0,0,0,.18)"],2);
    },3,1)});
    var whiteCeil=std(0xf5f4f0,.85,.02);
    var greyWall=std(0x8b8d90,.94,.02,{map:concreteTex});

    /* facade: red accent strip under the black/yellow sign */
    box(gFacade,13.3,.16,.3,M.redPaint,0,6.68,glassZFix());
    function glassZFix(){return 10.02}

    /* ---- reception lounge: blue sofas, wood arms, oval glass table ---- */
    function sofa(parent,x,z,ry){
      var g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;parent.add(g);
      rbox(g,2.7,.5,.95,M.blueFabric,0,.42,0,.09);
      rbox(g,2.7,.85,.28,M.blueFabric,0,.82,-.36,.09);
      [-.68,.68].forEach(function(cx){
        rbox(g,1.24,.22,.78,M.blueFabric2,cx,.68,.05,.08);
        var bk=rbox(g,1.24,.55,.2,M.blueFabric2,cx,.95,-.26,.08);bk.rotation.x=-.14;
      });
      [-1.42,1.42].forEach(function(ax){
        box(g,.24,.62,1.0,M.wood,ax,.62,0);
        box(g,.3,.08,1.06,M.wood,ax,.96,0);
      });
      [-1.25,1.25].forEach(function(lx){[-.36,.36].forEach(function(lz){
        cyl(g,.035,.035,.2,M.chrome,lx,.1,lz,10);
      })});
      castAll(g);return g;
    }
    plane(gGround,4.4,3.4,std(0x2c2c34,.95,0),3.6,.045,8.35,0,-Math.PI/2);
    plane(gGround,4.1,3.1,std(0x3d1454,.95,0),3.6,.052,8.35,0,-Math.PI/2);
    sofa(gGround,3.6,9.18,Math.PI);   /* back to the glass, facing in */
    sofa(gGround,3.6,7.52,0);         /* facing the glass */
    (function(){
      var t=new THREE.Group();t.position.set(3.6,0,8.35);gGround.add(t);
      var top=cyl(t,.62,.62,.045,M.glass,0,.46,0,36);top.scale.x=1.65;top.castShadow=false;
      var rim=new THREE.Mesh(new THREE.TorusGeometry(.62,.028,10,44),M.wood);
      rim.rotation.x=Math.PI/2;rim.position.y=.46;rim.scale.x=1.65;t.add(rim);
      [-.72,.72].forEach(function(lx){
        tube(t,lx,.02,-.3,lx,.44,-.3,.03,M.chrome);
        tube(t,lx,.02,.3,lx,.44,.3,.03,M.chrome);
        tube(t,lx,.06,-.34,lx,.06,.34,.024,M.chrome);
      });
      box(t,.5,.04,.34,M.white,-.25,.5,0,.3);
      cyl(t,.045,.04,.1,M.redPaint,.35,.54,.12,12);
      castAll(t);
    })();
    signPlane(gGround,3.2,.62,signTex("الاستقبال · RECEPTION","#0c0c0e","#ffd91a"),3.6,3.1,9.9,Math.PI);

    /* yellow/black pillars (ground columns) */
    [[-9.6,4.6],[9.6,4.6]].forEach(function(c){
      box(gGround,.58,3.1,.58,M.yellowPaint,c[0],1.55,c[1]).castShadow=true;
      box(gGround,.62,.5,.62,M.black,c[0],3.32,c[1]);
      box(gGround,.62,.42,.62,M.black,c[0],.21,c[1]);
    });

    /* ---- warm-up / cardio hall: light wood, magenta wall, mirrors ---- */
    plane(gGround,5.8,11.6,lightWoodMat,9.1,.045,4.2,0,-Math.PI/2);
    plane(gGround,11.6,3.3,magentaPanelMat,11.97,1.85,4.2,-Math.PI/2);
    box(gGround,.06,.09,11.6,M.goldEmit,11.94,3.56,4.2);
    [0.4,2.9,5.4].forEach(function(z){
      plane(gGround,2.25,1.95,M.mirror,6.34,1.72,z,Math.PI/2);
      box(gGround,.05,2.05,.06,M.yellowPaint,6.33,1.72,z-1.16);
      box(gGround,.05,2.05,.06,M.yellowPaint,6.33,1.72,z+1.16);
    });
    [["assets/images/photo-37.jpg",7.9],["assets/images/photo-38.jpg",10.4]].forEach(function(pr){
      plane(gGround,2.2,1.45,new THREE.MeshStandardMaterial({map:photoTex(pr[0]),roughness:.55}),pr[1],1.62,-1.43,0);
      box(gGround,2.3,.07,.05,M.yellowPaint,pr[1],2.38,-1.44);
      box(gGround,2.3,.07,.05,M.yellowPaint,pr[1],.86,-1.44);
    });

    /* ---- upstairs cardio + group fitness: light wood, yellow pillars,
            purple/magenta accents, mirrors, posters, TV ---- */
    var Y=3.4;
    plane(gUpper,11.5,7.05,lightWoodMat,-6.25,Y+.045,-4.48,0,-Math.PI/2);
    plane(gUpper,11.5,1.15,magentaPanelMat,-6.25,Y+.62,-7.96,0);
    [-10.6,-7.6,-4.6,-1.6].forEach(function(x){
      box(gUpper,.5,3.45,.5,M.yellowPaint,x,Y+1.72,-1.28).castShadow=true;
      box(gUpper,.54,.45,.54,M.black,x,Y+.22,-1.28);
    });
    [-9.1,-6.1,-3.1].forEach(function(x){
      plane(gUpper,2.7,1.95,M.mirror,x,Y+1.62,-1.06,Math.PI);
    });
    box(gUpper,1.7,.95,.08,M.black,-6.1,Y+2.95,-1.12);
    plane(gUpper,1.56,.82,M.screen,-6.1,Y+2.95,-1.17,Math.PI);
    [["assets/images/photo-39.jpg",-3.4],["assets/images/photo-40.jpg",-1.55]].forEach(function(pr){
      plane(gUpper,1.55,1.05,new THREE.MeshStandardMaterial({map:photoTex(pr[0]),roughness:.55}),pr[1],Y+.95,-7.95,0);
    });
    signPlane(gUpper,3.4,.62,signTex("حصص جماعية · GROUP FITNESS","#0c0c0e","#ffd91a"),-2.3,Y+2.9,-1.06,Math.PI);
    /* group-fitness corner: colourful mats, steps, balls, kettlebells */
    [[-3.1,-6.6,0xc2187a],[-1.7,-6.6,0x1e88c7],[-3.1,-5.1,0xf5c400],[-1.7,-5.1,0x2e9e5b]].forEach(function(m){
      plane(gUpper,1.3,1.35,std(m[2],.92,0),m[0],Y+.06,m[1],0,-Math.PI/2);
    });
    [[-3.25,-4.35,0xc2187a,.16],[-3.25,-4.35,0x5b2a86,.34],[-2.15,-4.35,0xf5c400,.16]].forEach(function(st){
      var step=rbox(gUpper,.95,st[3],.38,std(st[2],.8,.02),st[0],Y+st[3]/2+.05,st[1],.04);
      step.castShadow=true;
    });
    [[-1.25,-6.9,0xc2187a,.34],[-1.15,-6.05,0x1e88c7,.28],[-3.45,-7.15,0xf5c400,.3]].forEach(function(b){
      var ball=new THREE.Mesh(new THREE.SphereGeometry(b[3],22,16),std(b[2],.55,.02));
      ball.position.set(b[0],Y+b[3]+.05,b[1]);ball.castShadow=true;gUpper.add(ball);
      var stripe=new THREE.Mesh(new THREE.TorusGeometry(b[3]*.99,.018,8,36),M.white);
      stripe.position.copy(ball.position);stripe.rotation.x=Math.PI/2.4;gUpper.add(stripe);
    });
    for(var kb2=0;kb2<4;kb2++){
      var kg2=new THREE.Group();kg2.position.set(-3.4+kb2*.55,Y+.05,-3.95);gUpper.add(kg2);
      var bell2=new THREE.Mesh(new THREE.SphereGeometry(.14,16,12),M.plate);
      bell2.position.y=.14;bell2.scale.y=.92;kg2.add(bell2);
      var hd2=new THREE.Mesh(new THREE.TorusGeometry(.105,.026,8,18,Math.PI),
        std([0xc2187a,0xf5c400,0x1e88c7,0x2e9e5b][kb2],.6,.1));
      hd2.position.y=.26;kg2.add(hd2);castAll(kg2);
    }

    /* ---- boxing hall: checker mats, yellow pillars, ring, pear bags ---- */
    plane(gBox,9.96,8.96,checkerMat,-18,.075,-2.6,0,-Math.PI/2);
    [[-23.55,-7.55],[-12.45,-7.55],[-23.55,2.55],[-12.45,2.55]].forEach(function(c){
      box(gBox,.55,4.5,.55,M.yellowPaint,c[0],2.25,c[1]).castShadow=true;
      box(gBox,.6,.5,.6,M.black,c[0],.25,c[1]);
      box(gBox,.6,.4,.6,M.black,c[0],4.3,c[1]);
    });
    (function(){ /* ring: platform, red/black ropes, yellow/black posts */
      var r=new THREE.Group();r.position.set(-20.8,0,.2);gBox.add(r);
      box(r,4.6,.55,4.6,M.framePlain,0,.32,0);
      box(r,4.75,.16,4.75,M.redPaint,0,.12,0);
      plane(r,4.35,4.35,std(0xd8d4c8,.92,0),0,.605,0,0,-Math.PI/2);
      signPlane(r,3.4,.5,signTex("SF · BOXING","#0c0c0e","#ffd91a"),0,.34,2.32,0);
      var posts=[[-2.05,-2.05],[2.05,-2.05],[-2.05,2.05],[2.05,2.05]];
      posts.forEach(function(p,i){
        cyl(r,.07,.07,1.55,i%2?M.black:M.yellowPaint,p[0],1.32,p[1],14);
        rbox(r,.3,.62,.3,i%2?M.redPaint:M.black,p[0]*.94,1.28,p[1]*.94,.05);
      });
      [.92,1.28,1.64].forEach(function(h,li){
        var mat=li===1?M.black:M.redPaint;
        tube(r,-2.05,h,-2.05,2.05,h,-2.05,.032,mat);
        tube(r,-2.05,h,2.05,2.05,h,2.05,.032,mat);
        tube(r,-2.05,h,-2.05,-2.05,h,2.05,.032,mat);
        tube(r,2.05,h,-2.05,2.05,h,2.05,.032,mat);
      });
      castAll(r);
    })();
    /* pear bags: blue/yellow, yellow, black/green */
    [[-16.0,M.bagBlue,M.bagYellow],[-14.2,M.bagYellow,M.bagBlack],[-12.85,M.bagBlack,M.greenPaint]].forEach(function(pb){
      var g=new THREE.Group();g.position.set(pb[0],0,1.7);gBox.add(g);
      tube(g,0,4.6,0,0,2.62,0,.02,M.chrome);
      var pear=new THREE.Mesh(new THREE.SphereGeometry(.34,24,18),pb[1]);
      pear.scale.set(1,1.45,1);pear.position.y=2.05;g.add(pear);
      var tip=new THREE.Mesh(new THREE.SphereGeometry(.17,18,12),pb[2]);
      tip.scale.set(1,1.3,1);tip.position.y=2.48;g.add(tip);
      var band=new THREE.Mesh(new THREE.TorusGeometry(.335,.028,8,30),pb[2]);
      band.rotation.x=Math.PI/2;band.position.y=1.86;g.add(band);
      castAll(g);
    });
    signPlane(gBox,2.2,.55,signTex("SF","#c8102e","#ffffff"),-12.02,4.15,.2,-Math.PI/2);

    /* ---- weights basement: grey wood tile, low white ceiling,
            recessed lights, narrow high windows, yellow pillars ---- */
    var BY=-3.6;
    plane(gBase,24,18,greyWoodMat,0,BY+.025,1,0,-Math.PI/2);
    [[-12,2,-8,10],[5,12,-8,10],[2,5,-.8,10]].forEach(function(c){
      box(gBase,c[1]-c[0],.07,c[3]-c[2],whiteCeil,(c[0]+c[1])/2,-.31,(c[2]+c[3])/2);
    });
    for(var lx=-10.5;lx<=10.5;lx+=3)for(var lz=-6.5;lz<=8.5;lz+=3){
      if(lx>1.5&&lx<5.5&&lz<-.5)continue; /* stair opening */
      cyl(gBase,.17,.17,.035,M.framePlain,lx,-.36,lz,20);
      cyl(gBase,.13,.13,.04,M.ledWhite,lx,-.365,lz,20);
    }
    [-5,0,5].forEach(function(z){
      plane(gBase,2.3,.55,std(0xcfe0ea,.15,.3,{emissive:0xa9c2d2,emissiveIntensity:.85}),11.97,BY+3.05,z,-Math.PI/2);
      box(gBase,.07,.65,2.45,M.framePlain,11.99,BY+3.05,z);
    });
    [-5.5,5.5].forEach(function(z){
      plane(gBase,2.3,.55,std(0xcfe0ea,.15,.3,{emissive:0xa9c2d2,emissiveIntensity:.85}),-11.97,BY+3.05,z,Math.PI/2);
      box(gBase,.07,.65,2.45,M.framePlain,-11.99,BY+3.05,z);
    });
    [[-6,.6],[6,.6]].forEach(function(c){
      box(gBase,.58,3.3,.58,M.yellowPaint,c[0],BY+1.65,c[1]).castShadow=true;
      box(gBase,.62,.45,.62,M.black,c[0],BY+.22,c[1]);
    });

    /* ---- outdoor corridor: artificial grass, grey walls,
            black pull-up / dip frame ---- */
    plane(gExt,11.2,2.9,grassMat,-18,.02,5.1,0,-Math.PI/2);
    box(gExt,11.4,2.45,.28,greyWall,-18,1.22,6.62).castShadow=true;
    box(gExt,.28,2.45,3.1,greyWall,-23.72,1.22,5.1).castShadow=true;
    box(gExt,.28,2.45,3.62,greyWall,-12.35,1.22,4.81).castShadow=true;
    box(gExt,11.4,.14,.36,M.framePlain,-18,2.5,6.62);
    box(gExt,.36,.14,3.2,M.framePlain,-23.72,2.5,5.1);
    box(gExt,.36,.14,3.72,M.framePlain,-12.35,2.5,4.81);
    wallRun(gExt,-23.6,6.45,-12.5,6.45,0,.5);
    wallRun(gExt,-23.55,3.6,-23.55,6.45,0,.5);
    wallRun(gExt,-12.52,3.2,-12.52,6.45,0,.5);
    signPlane(gExt,3.6,.62,signTex("SF · OUTDOOR","#0c0c0e","#ffd91a"),-18,1.95,6.46,Math.PI);
    (function(){
      var f=new THREE.Group();f.position.set(-18.5,0,5.1);gExt.add(f);
      [[-.85,-.42],[.85,-.42],[-.85,.42],[.85,.42]].forEach(function(p){
        tube(f,p[0],0,p[1],p[0],2.45,p[1],.05,M.black);
        box(f,.5,.07,.5,M.black,p[0],.035,p[1]);
      });
      tube(f,-.85,2.45,-.42,.85,2.45,-.42,.042,M.black);
      tube(f,-.85,2.45,.42,.85,2.45,.42,.042,M.black);
      tube(f,-.85,2.45,-.42,-.85,2.45,.42,.042,M.black);
      tube(f,.85,2.45,-.42,.85,2.45,.42,.042,M.black);
      tube(f,-.85,1.35,-.42,.85,1.35,-.42,.036,M.black);
      /* dip bars */
      tube(f,1.15,1.25,-.3,2.15,1.25,-.3,.04,M.black);
      tube(f,1.15,1.25,.3,2.15,1.25,.3,.04,M.black);
      tube(f,2.15,0,-.3,2.15,1.25,-.3,.045,M.black);
      tube(f,2.15,0,.3,2.15,1.25,.3,.045,M.black);
      tube(f,.85,.9,-.42,1.15,1.25,-.3,.032,M.black);
      tube(f,.85,.9,.42,1.15,1.25,.3,.032,M.black);
      castAll(f);
    })();
    plant(gExt,-13.1,0,6.05,1.1);plant(gExt,-22.9,0,4.15,1.1);
  })();

  /* ---------- equipment ---------- */
  var pickGroups={},leds={},bags=[],belts=[],bikeWheels=[];
  function floorGroup(y){return y>1.7?gUpper:(y<-1?gBase:(arguments[1]?gBox:gGround))}
  function regGroup(e,g){
    g.position.set(e.pos[0],e.pos[2],e.pos[1]);g.rotation.y=e.ry||0;
    floorGroup(e.pos[2],e.id==="boxing").add(g);
    g.traverse(function(o){o.userData.eqId=e.id});
    castAll(g);
    pickGroups[e.id]=g;
    /* status light disc on the floor, on the side you approach from */
    var led=new THREE.Mesh(new THREE.CylinderGeometry(.17,.19,.035,22),
      new THREE.MeshStandardMaterial({color:0x00c853,emissive:0x00c853,emissiveIntensity:1.5,roughness:.4}));
    var vx=e.view[0]-e.pos[0],vz=e.view[1]-e.pos[1],vl=Math.hypot(vx,vz)||1;
    led.position.set(e.pos[0]+vx/vl*Math.min(2.1,vl*.62),e.pos[2]+.045,e.pos[1]+vz/vl*Math.min(2.1,vl*.62));
    floorGroup(e.pos[2],e.id==="boxing").add(led);
    leds[e.id]=led;
    return g;
  }
  function weightStack(g,x,z,h){
    rbox(g,.66,h,.54,M.frame,x,h/2,z,.05);
    box(g,.7,.09,.58,M.framePlain,x,h+.02,z);
    box(g,.7,.12,.58,M.framePlain,x,.06,z);
    /* window showing the numbered plate stack */
    var stackTex=canvasTex(128,512,function(c2,w,hh){
      c2.fillStyle="#101013";c2.fillRect(0,0,w,hh);
      for(var i=0;i<12;i++){
        var y=14+i*41;
        c2.fillStyle=i%3?"#33333a":"#4a3d08";c2.fillRect(10,y,w-20,34);
        c2.strokeStyle="#0a0a0c";c2.lineWidth=3;c2.strokeRect(10,y,w-20,34);
        c2.fillStyle="#f0c800";c2.font="900 24px Arial";c2.textAlign="center";
        c2.fillText(String(5+i*5),w/2,y+26);
        c2.fillStyle="#c8ccd2";c2.beginPath();c2.arc(w/2,y+17,5,0,7);c2.fill();
      }
    });
    plane(g,.4,h-.42,new THREE.MeshStandardMaterial({map:stackTex,roughness:.5,metalness:.4}),x,h/2,z+.285,0);
    box(g,.46,h-.36,.02,M.glass,x,h/2,z+.30);
    tube(g,x-.14,.3,z+.1,x-.14,h-.18,z+.1,.016,M.chrome);
    tube(g,x+.14,.3,z+.1,x+.14,h-.18,z+.1,.016,M.chrome);
    var pin=cyl(g,.02,.02,.22,M.gold,x+.2,.62,z+.34,10);pin.rotation.x=Math.PI/2;
    var pinBall=new THREE.Mesh(new THREE.SphereGeometry(.045,12,10),M.bumperRed);
    pinBall.position.set(x+.2,.62,z+.47);g.add(pinBall);
    var pul=cyl(g,.11,.11,.05,M.framePlain,x,h+.14,z,22);pul.rotation.x=Math.PI/2;
    var pulRim=new THREE.Mesh(new THREE.TorusGeometry(.11,.018,8,26),M.gold);
    pulRim.position.set(x,h+.14,z+.03);g.add(pulRim);
    tube(g,x,h+.24,z,x,h+.42,z,.012,M.chrome);
  }
  function buildTreadmill(e){
    var g=new THREE.Group();
    e.offs.forEach(function(off,idx){
      var t=new THREE.Group();t.position.set(off[0],0,off[1]);g.add(t);
      rbox(t,.94,.2,2.2,M.frame,0,.17,.08,.06);
      var beltMat=std(0x141416,.95,0);
      beltMat.map=canvasTex(128,256,function(c2,w,h){
        c2.fillStyle="#141416";c2.fillRect(0,0,w,h);
        speckle(c2,w,h,700,["rgba(255,255,255,.08)","rgba(0,0,0,.4)"],2);
        c2.fillStyle="rgba(240,200,0,.85)";c2.fillRect(0,0,w,7);
      },1,3);
      var belt=box(t,.62,.05,1.78,beltMat,0,.29,.24);
      belts.push({mat:beltMat,idx:idx,mesh:belt});
      box(t,.1,.06,1.86,M.framePlain,-.42,.3,.22);box(t,.1,.06,1.86,M.framePlain,.42,.3,.22);
      tube(t,-.44,.25,-.8,-.44,1.34,-.98,.046,M.frame2);tube(t,.44,.25,-.8,.44,1.34,-.98,.046,M.frame2);
      tube(t,-.44,1.06,-.92,-.44,1.06,-.22,.032,M.chrome);tube(t,.44,1.06,-.92,.44,1.06,-.22,.032,M.chrome);
      var con=rbox(t,.98,.6,.1,M.framePlain,0,1.56,-1.0,.04);con.rotation.x=-.16;
      var scr=box(t,.84,.46,.03,M.screen,0,1.57,-.94);scr.rotation.x=-.16;
      var hood=rbox(t,.78,.24,.62,M.frame2,0,.36,-.82,.09);
      box(t,.6,.05,.1,M.magenta,0,.47,-1.08);
      box(t,.035,.09,1.9,M.magenta,-.5,.22,.08);box(t,.035,.09,1.9,M.magenta,.5,.22,.08);
      [-1,1].forEach(function(sd){
        box(t,.09,.3,2.05,M.framePlain,sd*.47,.2,.1);
        var grip=cyl(t,.028,.028,.62,M.grip,sd*.44,1.06,-.55,12);grip.rotation.x=Math.PI/2;
        cyl(t,.055,.065,.05,M.grip,sd*.4,.035,1.08,12);
        cyl(t,.055,.065,.05,M.grip,sd*.4,.035,-.92,12);
        var cup=cyl(t,.055,.045,.07,M.framePlain,sd*.36,1.34,-.96,14);
      });
      var estop=cyl(t,.045,.045,.03,M.bumperRed,.3,1.34,-.9,14);estop.rotation.x=-.16;
      box(t,.34,.035,.09,M.goldEmit,0,1.3,-.9);
      var towel=rbox(t,.2,.035,.44,std(0xb9c4cc,.95,0),-.44,1.09,-.45,.015);towel.castShadow=true;
      cyl(t,.035,.035,.22,std(0x24507e,.4,.1),.44,1.18,-.8,12);
      cyl(t,.02,.02,.07,M.white,.44,1.32,-.8,10);
    });
    return regGroup(e,g);
  }
  function buildBike(e){
    var g=new THREE.Group();
    e.offs.forEach(function(off,idx){
      var b=new THREE.Group();b.position.set(off[0],0,off[1]);g.add(b);
      rbox(b,.56,.1,1.4,M.frame,0,.09,0,.04);
      var wheel=new THREE.Group();wheel.position.set(0,.44,-.44);b.add(wheel);
      var disc=cyl(wheel,.35,.35,.09,M.frame2,0,0,0,28);disc.rotation.z=Math.PI/2;
      var rim=new THREE.Mesh(new THREE.TorusGeometry(.35,.02,8,36),M.gold);
      rim.rotation.y=Math.PI/2;wheel.add(rim);
      for(var sp=0;sp<3;sp++){
        var spoke=box(wheel,.03,.66,.03,M.steel,0,0,0);spoke.rotation.x=sp*Math.PI/3;
      }
      bikeWheels.push({wheel:wheel,idx:idx});
      tube(b,0,.22,.52,0,.95,.34,.052,M.frame);
      tube(b,0,.3,-.3,0,.52,.08,.046,M.frame);
      var saddle=new THREE.Mesh(new THREE.SphereGeometry(.19,18,12),M.vinyl);
      saddle.scale.set(1.15,.34,1.5);saddle.position.set(0,1.04,.32);b.add(saddle);
      tube(b,0,.3,-.36,0,1.2,-.64,.046,M.frame);
      tube(b,-.31,1.27,-.68,.31,1.27,-.68,.032,M.chrome);
      [-1,1].forEach(function(sd){
        tube(b,sd*.31,1.27,-.68,sd*.34,1.18,-.5,.026,M.grip);
        tube(b,sd*.34,1.18,-.5,sd*.3,1.08,-.62,.026,M.grip);
        box(b,.62,.07,.14,M.framePlain,0,.045,sd>0?.62:-.62);
        cyl(b,.04,.05,.06,M.grip,-.28,.03,sd>0?.62:-.62,10);
        cyl(b,.04,.05,.06,M.grip,.28,.03,sd>0?.62:-.62,10);
      });
      var knob=cyl(b,.055,.055,.07,M.bumperRed,0,.86,-.44,14);knob.rotation.x=.7;
      var numTex=canvasTex(128,128,function(c2,w,h){c2.fillStyle="#c2187a";c2.beginPath();c2.arc(64,64,60,0,7);c2.fill();c2.strokeStyle="#fff";c2.lineWidth=6;c2.stroke();c2.fillStyle="#fff";c2.font="900 62px Arial";c2.textAlign="center";c2.fillText(String(idx+1),64,86)});
      plane(b,.3,.3,new THREE.MeshStandardMaterial({map:numTex,transparent:true,roughness:.5}),0,.98,-.78,Math.PI);
      var scr=box(b,.48,.34,.04,M.screen,0,1.46,-.7);scr.rotation.x=-.2;
      cyl(b,.16,.16,.08,M.gold,0,.5,.06,22).rotation.z=Math.PI/2;
      tube(b,-.24,.5,.06,-.24,.28,.2,.028,M.chrome);tube(b,.24,.5,.06,.24,.72,-.08,.028,M.chrome);
      box(b,.16,.04,.3,M.black,-.24,.26,.22);box(b,.16,.04,.3,M.black,.24,.74,-.1);
    });
    return regGroup(e,g);
  }
  function buildBench(e){
    var g=new THREE.Group();
    e.offs.forEach(function(off){
      var b=new THREE.Group();b.position.set(off[0],0,off[1]);g.add(b);
      rbox(b,.36,.16,1.52,M.vinyl,0,.54,.15,.06);
      rbox(b,.3,.1,.34,M.vinyl,0,.6,-.62,.05);
      box(b,.52,.09,1.15,M.frame,0,.43,.15);
      box(b,.64,.43,.11,M.frame,0,.21,.72);box(b,.64,.43,.11,M.frame,0,.21,-.42);
      [-1,1].forEach(function(sd){
        box(b,.13,1.32,.13,M.frameYellow,sd*.63,.66,-.55);
        box(b,.5,.09,.62,M.frame,sd*.63,.045,-.55);
        for(var hh=0;hh<5;hh++){
          var hole=cyl(b,.021,.021,.15,M.grip,sd*.63,.72+hh*.13,-.55,10);hole.rotation.x=Math.PI/2;
        }
        box(b,.11,.09,.34,M.gold,sd*.63,1.26,-.44);
        box(b,.11,.2,.06,M.gold,sd*.63,1.34,-.6);
        tube(b,sd*.63,.42,-.72,sd*.63,.42,-1.02,.03,M.chrome);
        var sp=cyl(b,.27,.27,.08,M.bumperBlue,sd*.63,.42,-.94,24);sp.rotation.x=Math.PI/2;
      });
      barbell(b,0,1.32,-.45,2.15,3);
      box(b,1.8,.04,2.4,M.matGrey,0,.025,.1);
    });
    return regGroup(e,g);
  }
  function buildDumbbell(e){
    var g=new THREE.Group();
    [.42,.94].forEach(function(y,ri){
      box(g,5.7,.1,.52,M.frameYellow,0,y,0);
      box(g,5.7,.05,.06,M.gold,0,y+.07,.27);
      for(var i=0;i<8;i++){
        var x=-2.48+i*.71,r=.13+((i+ri)%4)*.036;
        [-1,1].forEach(function(s){
          var d=cyl(g,r,r,.13,M.grip,x,y+.17,s*.18,6);d.rotation.x=Math.PI/2;d.rotation.y=.26;
          var cap=cyl(g,r*.45,r*.45,.03,M.gold,x,y+.17,s*.255,18);cap.rotation.x=Math.PI/2;
        });
        var hnd=cyl(g,.029,.029,.36,M.chrome,x,y+.17,0);hnd.rotation.x=Math.PI/2;
        [-.07,0,.07].forEach(function(kz){
          var kn=cyl(g,.033,.033,.035,M.framePlain,x,y+.17,kz,12);kn.rotation.x=Math.PI/2;
        });
        box(g,.3,.05,.5,M.framePlain,x,y-.02,0);
      }
    });
    [-2.78,2.78].forEach(function(x){box(g,.13,1.08,.64,M.frame2,x,.54,0)});
    box(g,5.9,.045,1.15,M.matGrey,0,.03,.2);
    return regGroup(e,g);
  }
  function buildLat(e){
    var g=new THREE.Group();
    e.offs.forEach(function(off){
      var m=new THREE.Group();m.position.set(off[0],0,off[1]);g.add(m);
      weightStack(m,0,-.88,2.15);
      tube(m,-.52,0,-.52,-.52,2.38,-.52,.052,M.frameWhite);tube(m,.52,0,-.52,.52,2.38,-.52,.052,M.frameWhite);
      tube(m,0,2.42,-.52,0,2.42,.44,.052,M.frame2);
      var lpul=cyl(m,.12,.12,.055,M.framePlain,0,2.42,.44,22);lpul.rotation.z=Math.PI/2;
      tube(m,0,2.42,.44,0,1.94,.44,.014,M.chrome);
      barbell(m,0,1.92,.44,1.28,0);
      [-1,1].forEach(function(sd){
        var grip=cyl(m,.032,.032,.3,M.grip,sd*.52,1.92,.44,12);grip.rotation.z=Math.PI/2;
        var roll=cyl(m,.085,.085,.3,M.vinyl,sd*.19,.78,.62,16);roll.rotation.z=Math.PI/2;
        tube(m,sd*.19,.78,.62,sd*.19,.4,.5,.032,M.frame2);
      });
      rbox(m,.52,.14,.52,M.vinyl,0,.6,.34,.055);
      box(m,.15,.56,.15,M.frame,0,.28,.34);
      rbox(m,.74,.11,.32,M.diamond,0,.25,.82,.03);
      box(m,1.55,.04,2.3,M.matGrey,0,.025,-.08);
    });
    return regGroup(e,g);
  }
  function buildCable(e){
    var g=new THREE.Group();
    [-1.58,1.58].forEach(function(x){
      weightStack(g,x,-.52,2.32);
      tube(g,x,0,-.1,x,2.52,-.1,.056,M.frameYellow);
      box(g,.17,2.3,.17,M.frameYellow,x,1.25,-.1);
      for(var hh=0;hh<9;hh++){
        var hole=cyl(g,.02,.02,.19,M.grip,x,.45+hh*.21,-.1,10);hole.rotation.x=Math.PI/2;
      }
      rbox(g,.26,.34,.26,M.framePlain,x,2.32,.0,.04);
      var pul=cyl(g,.145,.145,.06,M.gold,x,2.44,.02,24);pul.rotation.x=Math.PI/2;
      var pul2=cyl(g,.09,.09,.05,M.framePlain,x,2.14,.08,20);pul2.rotation.x=Math.PI/2;
      tube(g,x,2.44,.05,x*.55,1.56,.56,.013,M.chrome);
      tube(g,x,2.3,-.02,x,1.1,-.34,.011,M.chrome);
      var hd=new THREE.Mesh(new THREE.TorusGeometry(.11,.023,8,20),M.chrome);
      hd.position.set(x*.55,1.49,.59);g.add(hd);
      box(g,.52,.09,1.2,M.frame,x,.045,.05);
    });
    tube(g,-1.58,2.55,-.1,1.58,2.55,-.1,.056,M.frameRed);
    box(g,1.8,.05,.13,M.goldEmit,0,2.62,-.1);
    return regGroup(e,g);
  }
  function buildPec(e){
    var g=new THREE.Group();
    weightStack(g,0,-.78,2.02);
    tube(g,-.56,0,-.42,-.56,2.28,-.42,.052,M.frameWhite);tube(g,.56,0,-.42,.56,2.28,-.42,.052,M.frameWhite);
    tube(g,-.56,2.28,-.42,.56,2.28,-.42,.052,M.frame2);
    [-1,1].forEach(function(s){
      var cam=cyl(g,.17,.17,.07,M.gold,s*.56,2.14,-.36,24);cam.rotation.x=Math.PI/2;
      tube(g,s*.56,2.12,-.36,s*.8,1.46,.06,.043,M.chrome);
      rbox(g,.15,.78,.34,M.vinyl,s*.82,1.44,.09,.06);
      tube(g,s*.82,1.86,.09,s*.82,2.06,.16,.028,M.grip);
      tube(g,s*.56,2.05,-.3,s*.4,1.2,-.62,.011,M.chrome);
    });
    rbox(g,.52,.15,.54,M.vinyl,0,.6,.06,.055);
    rbox(g,.5,.9,.15,M.vinyl,0,1.08,-.3,.06);
    box(g,.15,.56,.15,M.frame,0,.28,.06);
    return regGroup(e,g);
  }
  function buildSquat(e){
    var g=new THREE.Group();
    e.offs.forEach(function(off){
      var m=new THREE.Group();m.position.set(off[0],0,off[1]);g.add(m);
      [-.76,.76].forEach(function(x){[-.56,.56].forEach(function(z){
        box(m,.15,2.38,.15,M.frameYellow,x,1.19,z);
        box(m,.34,.08,.34,M.frame,x,.04,z);
      })});
      [-.76,.76].forEach(function(x){
        for(var hh=0;hh<8;hh++){
          var hole=cyl(m,.021,.021,.17,M.grip,x,.55+hh*.23,-.56,10);hole.rotation.x=Math.PI/2;
          var hole2=cyl(m,.021,.021,.17,M.grip,x,.55+hh*.23,.56,10);hole2.rotation.x=Math.PI/2;
        }
        box(m,.12,.1,.3,M.gold,x,1.58,-.46);
        box(m,.12,.22,.06,M.gold,x,1.66,-.6);
        tube(m,x,.5,.56,x,.5,.92,.03,M.chrome);
        var sp=cyl(m,.29,.29,.08,M.bumperRed,x,.5,.84,24);sp.rotation.x=Math.PI/2;
      });
      [-.56,.56].forEach(function(z){tube(m,-.76,2.35,z,.76,2.35,z,.052,M.frame2)});
      [-.76,.76].forEach(function(x){
        tube(m,x,2.35,-.56,x,2.35,.56,.052,M.frame2);
        box(m,.17,.1,1.28,M.gold,x,.74,0);
        for(var h=0;h<6;h++)cyl(m,.022,.022,.16,M.chrome,x,1.0+h*.22,-.56,8).rotation.x=Math.PI/2;
      });
      tube(m,-.76,2.35,.56,.76,2.35,.56,.04,M.chrome);
      [-.4,0,.4].forEach(function(gx){
        var grip=cyl(m,.045,.045,.3,M.grip,gx,2.35,.56,12);grip.rotation.z=Math.PI/2;
      });
      barbell(m,0,1.64,-.56,2.24,3);
      box(m,2.05,.05,1.95,M.matGrey,0,.03,0);
      box(m,2.07,.035,.1,M.goldEmit,0,.065,.98);
    });
    return regGroup(e,g);
  }
  function buildLegPress(e){
    var g=new THREE.Group();
    e.offs.forEach(function(off){
      var m=new THREE.Group();m.position.set(off[0],0,off[1]);g.add(m);
      box(m,1.28,.17,2.35,M.frameRed,0,.15,0);
      var sled=new THREE.Group();sled.position.set(0,.98,-.56);sled.rotation.x=-.72;m.add(sled);
      rbox(sled,1.1,.12,1.1,M.diamond,0,0,0,.03);
      box(sled,1.08,.07,.13,M.gold,0,.08,-.46);
      box(sled,.9,.05,.08,M.grip,0,.09,.1);
      [-1,1].forEach(function(sd){
        var roll=cyl(sled,.09,.09,.07,M.framePlain,sd*.62,-.12,-.34,18);roll.rotation.z=Math.PI/2;
        var roll2=cyl(sled,.09,.09,.07,M.framePlain,sd*.62,-.12,.34,18);roll2.rotation.z=Math.PI/2;
      });
      [-1,1].forEach(function(s){
        for(var i=0;i<3;i++){
          var p=cyl(sled,.31-i*.04,.31-i*.04,.085,M.plate,s*.7,0,-.1+i*.02,26);p.rotation.z=Math.PI/2;
        }
        tube(m,s*.6,.26,.76,s*.6,1.52,-.96,.046,M.chrome);
      });
      var seat=rbox(m,.66,.17,.76,M.vinyl,0,.54,.74,.06);seat.rotation.x=.35;
      var back=rbox(m,.66,1.0,.17,M.vinyl,0,.8,1.04,.06);back.rotation.x=.35;
      var head=rbox(m,.4,.3,.13,M.vinyl,0,1.28,1.18,.05);head.rotation.x=.35;
      [-1,1].forEach(function(sd){
        tube(m,sd*.48,.62,.95,sd*.48,.92,.62,.03,M.chrome);
        var grip=cyl(m,.035,.035,.3,M.grip,sd*.48,.92,.55,12);grip.rotation.x=Math.PI/2;
        box(m,.16,.3,.16,M.bumperRed,sd*.6,.42,.62);
      });
    });
    return regGroup(e,g);
  }
  function buildDeadlift(e){
    var g=new THREE.Group();
    box(g,4.7,.1,2.55,M.grip,0,.05,0);
    box(g,1.7,.115,2.55,M.wood,0,.057,0);
    [-1.75,1.75].forEach(function(px){box(g,1.15,.115,2.55,M.matGrey,px,.057,0)});
    box(g,4.7,.11,.13,M.gold,0,.055,1.28);box(g,4.7,.11,.13,M.gold,0,.055,-1.28);
    e.offs.forEach(function(off){
      barbell(g,off[0],.37,off[1]+.55,2.18,3);
      [-.82,.82].forEach(function(dx,di){
        var p=cyl(g,.37,.37,.1,di?M.bumperBlue:M.bumperRed,off[0]+dx,.37,off[1]-.78,30);p.rotation.z=Math.PI/2;
        var hub=cyl(g,.08,.08,.11,M.steel,off[0]+dx,.37,off[1]-.78,16);hub.rotation.z=Math.PI/2;
      });
    });
    var chalk=cyl(g,.26,.2,.72,M.frame2,2.05,.36,-.85,16);
    cyl(g,.22,.22,.06,M.white,2.05,.75,-.85,16);
    return regGroup(e,g);
  }
  function buildBoxing(e){
    var g=new THREE.Group();
    [-5.1,5.1].forEach(function(x){
      box(g,.17,3.15,.17,M.frame2,x,1.57,0);
      box(g,.62,.09,1.5,M.frame,x,.045,-.35);
      tube(g,x,2.7,0,x,3.02,-1.05,.04,M.frame2);
    });
    tube(g,-5.1,3.08,0,5.1,3.08,0,.062,M.frame2);
    tube(g,-5.1,3.08,0,-5.1,3.08,-1.1,.05,M.frame2);tube(g,5.1,3.08,0,5.1,3.08,-1.1,.05,M.frame2);
    e.offs.forEach(function(off,i){
      var pivot=new THREE.Group();pivot.position.set(off[0],3.05,0);g.add(pivot);
      for(var c=0;c<4;c++){
        var a=c/4*Math.PI*2;
        tube(pivot,Math.cos(a)*.17,-.06,Math.sin(a)*.17,0,-.5,0,.016,M.grip);
        box(pivot,.09,.2,.03,M.grip,Math.cos(a)*.3,-.62,Math.sin(a)*.3,-a);
      }
      for(var lk=0;lk<4;lk++){
        var link=new THREE.Mesh(new THREE.TorusGeometry(.045,.013,8,16),M.chrome);
        link.position.y=-.06-lk*.085;link.rotation.y=lk%2?Math.PI/2:0;pivot.add(link);
      }
      var swivel=cyl(pivot,.05,.05,.09,M.steel,0,-.46,0,14);
      var bag=new THREE.Group();bag.position.y=-.52;pivot.add(bag);
      var mat=[M.bagBlue,M.bagYellow,M.bagBlack][i];
      cyl(bag,.31,.35,1.52,mat,0,-.79,0,34);
      var top=new THREE.Mesh(new THREE.SphereGeometry(.31,22,14),mat);
      top.scale.y=.55;top.position.y=-.05;bag.add(top);
      var bot=new THREE.Mesh(new THREE.SphereGeometry(.35,22,14),mat);
      bot.scale.y=.55;bot.position.y=-1.52;bag.add(bot);
      [.38,1.0].forEach(function(y){
        var band=new THREE.Mesh(new THREE.TorusGeometry(.335,.03,8,30),[M.bagYellow,M.bagBlack,M.greenPaint][i]);
        band.rotation.x=Math.PI/2;band.position.y=-y;bag.add(band);
      });
      [.16,.68,1.24].forEach(function(y){
        var seam=new THREE.Mesh(new THREE.TorusGeometry(.345,.008,6,30),M.grip);
        seam.rotation.x=Math.PI/2;seam.position.y=-y;bag.add(seam);
      });
      for(var st=0;st<6;st++){
        var sa=st/6*Math.PI*2;
        tube(bag,Math.cos(sa)*.345,-.18,Math.sin(sa)*.345,Math.cos(sa)*.355,-1.42,Math.sin(sa)*.355,.007,M.grip);
      }
      var logoMat=new THREE.MeshBasicMaterial({map:canvasTex(256,180,function(c2,w,h){
        c2.clearRect(0,0,w,h);c2.fillStyle="#f0c800";c2.textAlign="center";
        c2.font="900 74px Arial";c2.fillText("★",w/2,82);
        c2.fillStyle="#fff";c2.font="900 40px Arial";c2.fillText("STAR",w/2,140);
      }),transparent:true});
      plane(bag,.42,.3,logoMat,0,-.72,.345,0);
      plane(bag,.42,.3,logoMat,0,-.72,-.345,Math.PI);
      bags.push({pivot:pivot,phase:i*1.9,idx:i});
    });
    return regGroup(e,g);
  }
  function buildCali(e){
    var g=new THREE.Group();
    box(g,5.7,.05,2.65,M.matGrey,0,.03,0);
    [-2.55,-.85,.85,2.55].forEach(function(x){
      box(g,.15,2.78,.15,M.frameYellow,x,1.39,-.56);
      box(g,.15,1.52,.15,M.frameYellow,x,.76,.76);
    });
    tube(g,-2.55,2.75,-.56,2.55,2.75,-.56,.041,M.chrome);
    tube(g,-2.55,2.38,-.56,2.55,2.38,-.56,.033,M.gold);
    [-1.7,0,1.7].forEach(function(x){
      tube(g,x-.33,1.5,.76,x-.33,1.5,-.1,.036,M.chrome);
      tube(g,x+.33,1.5,.76,x+.33,1.5,-.1,.036,M.chrome);
      tube(g,x-.33,1.5,-.1,x+.33,1.5,-.1,.03,M.chrome);
      [-1,1].forEach(function(sd){
        var grip=cyl(g,.042,.042,.52,M.grip,x+sd*.33,1.5,.34,12);grip.rotation.x=Math.PI/2;
        rbox(g,.16,.62,.09,M.vinyl,x+sd*.33,1.12,.82,.04);
      });
    });
    for(var rg=0;rg<5;rg++)tube(g,-2.55,.55+rg*.42,-.56,-.85,.55+rg*.42,-.56,.026,M.chrome);
    [-2.55,-.85,.85,2.55].forEach(function(x){
      box(g,.4,.08,.4,M.frame,x,.04,-.56);box(g,.4,.08,.4,M.frame,x,.04,.76);
    });
    return regGroup(e,g);
  }
  var BUILDERS={treadmill:buildTreadmill,bike:buildBike,bench:buildBench,dumbbell:buildDumbbell,lat:buildLat,cable:buildCable,pecdeck:buildPec,squat:buildSquat,legpress:buildLegPress,deadlift:buildDeadlift,boxing:buildBoxing,cali:buildCali};
  EQ.forEach(function(e){BUILDERS[e.id](e)});

  /* extra selectorized machines lined up in the basement centre */
  (function(){
    var Y=-3.6;
    [-4.6,-2.2,.2].forEach(function(z,i){
      var m=new THREE.Group();m.position.set(.7,Y,z);m.rotation.y=-Math.PI/2;gBase.add(m);
      weightStack(m,0,-.8,1.95);
      tube(m,-.5,0,-.45,-.5,2.15,-.45,.05,M.frameWhite);tube(m,.5,0,-.45,.5,2.15,-.45,.05,M.frameWhite);
      tube(m,-.5,2.15,-.45,.5,2.15,-.45,.05,M.frameWhite);
      rbox(m,.52,.15,.55,M.vinyl,0,.6,.25,.055);
      rbox(m,.52,.92,.16,M.vinyl,0,1.12,-.12,.06);
      if(i===0){[-1,1].forEach(function(s){tube(m,s*.5,1.9,-.3,s*.68,1.15,.25,.04,M.chrome);
        rbox(m,.14,.52,.28,M.vinyl,s*.7,1.1,.28,.05)})}
      if(i===1){rbox(m,.8,.16,.32,M.vinyl,0,.42,.78,.05);
        tube(m,-.4,.42,.78,-.4,.95,.6,.04,M.chrome);tube(m,.4,.42,.78,.4,.95,.6,.04,M.chrome);
        tube(m,-.4,.95,.6,.4,.95,.6,.04,M.chrome)}
      if(i===2){[-1,1].forEach(function(s){tube(m,s*.52,2.05,-.35,s*.66,1.5,.3,.04,M.chrome);
        tube(m,s*.66,1.5,.3,s*.5,1.42,.62,.032,M.chrome)})}
      box(m,1.4,.04,2.0,M.matGrey,0,.025,-.05);
      castAll(m);
    });
  })();


  /* merge static meshes per material: far fewer draw calls, same look */
  var pickMeshes=[];
  (function mergeStatic(){
    if(!THREE.BufferGeometryUtils||!THREE.BufferGeometryUtils.mergeGeometries)return;
    var keep=new Set();
    bags.forEach(function(b){b.pivot.traverse(function(o){keep.add(o)})});
    bikeWheels.forEach(function(b){b.wheel.traverse(function(o){keep.add(o)})});
    belts.forEach(function(b){if(b.mesh)keep.add(b.mesh)});
    Object.keys(leds).forEach(function(k){keep.add(leds[k])});
    if(fanBlades)fanBlades.traverse(function(o){keep.add(o)});
    [gExt,gFacade,gGround,gUpper,gBase,gBox,gRoof,gUpperSlab,gGroundSlab].forEach(function(root){
      root.updateMatrixWorld(true);
      var buckets={},order=[];
      var meshes=[];
      root.traverse(function(o){if(o.isMesh)meshes.push(o)});
      meshes.forEach(function(m){
        if(keep.has(m)||!m.material||m.material.transparent)return;
        var key=m.material.uuid+"|"+(m.userData.eqId||"")+"|"+(m.castShadow?1:0);
        if(!buckets[key]){buckets[key]={mat:m.material,eq:m.userData.eqId||null,cast:m.castShadow,items:[]};order.push(key)}
        buckets[key].items.push(m);
      });
      order.forEach(function(key){
        var b=buckets[key];
        if(b.items.length<2)return;
        var geos=b.items.map(function(m){
          m.updateWorldMatrix(true,false);
          return m.geometry.clone().applyMatrix4(m.matrixWorld);
        });
        var merged=null;
        try{merged=THREE.BufferGeometryUtils.mergeGeometries(geos,false)}catch(e){merged=null}
        if(!merged)return;
        var mesh=new THREE.Mesh(merged,b.mat);
        mesh.castShadow=b.cast;mesh.receiveShadow=true;
        if(b.eq)mesh.userData.eqId=b.eq;
        root.add(mesh);
        b.items.forEach(function(m){if(m.parent)m.parent.remove(m)});
      });
    });
    [gGround,gUpper,gBase,gBox].forEach(function(root){
      root.traverse(function(o){if(o.isMesh&&o.userData.eqId)pickMeshes.push(o)});
    });
  })();

  /* selection ring on the floor */
  var selRing=new THREE.Mesh(new THREE.RingGeometry(.94,1,56),
    new THREE.MeshBasicMaterial({color:0xf0c800,transparent:true,opacity:.9,side:THREE.DoubleSide,depthWrite:false}));
  selRing.rotation.x=-Math.PI/2;scene.add(selRing);
  function placeSelection(id){
    var e=byId[id];
    selRing.position.set(e.pos[0],e.pos[2]+.06,e.pos[1]);
    selRing.scale.setScalar(e.r);
  }
  placeSelection(state.sel);

  /* soften environment reflections except mirror/chrome/glass */
  scene.traverse(function(o){
    if(o.isMesh&&o.material&&o.material.isMeshStandardMaterial&&o.material.envMapIntensity===1)
      o.material.envMapIntensity=.5;
  });
  M.mirror.envMapIntensity=1.7;M.chrome.envMapIntensity=.6;M.glass.envMapIntensity=1.6;

  /* ---------- first-person player ---------- */
  var EYE=1.68;
  var player={x:-6.8,z:9.2,y:0,yaw:.18,pitch:-.015,bob:0,moving:0,targetY:0};
  /* The camera is the person: eye height on the floor, always.
     There is no orbit, top or free camera to fly away with. */

  function inRect(x,z,r){return x>=r[0]&&x<=r[1]&&z>=r[2]&&z<=r[3]}
  function regionHeight(x,z,curY){
    var cands=[];
    var ground=inRect(x,z,[-11.55,11.55,-7.55,9.55])&&!inRect(x,z,[1.95,5.05,-7.9,-.75])
      &&!inRect(x,z,[-8.55,-6.45,-6.2,.8]);
    var boxing=inRect(x,z,[-23.55,-11.55,-7.55,2.55]);
    if(ground||boxing)cands.push(0);
    if(inRect(x,z,[-23.2,-12.7,3.55,6.15]))cands.push(0); /* outdoor grass corridor */
    if(inRect(x,z,[-14.15,-12.85,2.35,3.75]))cands.push(0); /* boxing glass door */
    if(inRect(x,z,[-11.55,11.55,-7.55,-1.05])&&!inRect(x,z,[-8.55,-6.45,-6.05,-1.0]))cands.push(3.4);
    if(inRect(x,z,[-11.55,11.55,-7.55,9.55])&&!inRect(x,z,[1.95,5.05,-6.2,-.75]))cands.push(-3.6);
    if(inRect(x,z,[-8.35,-6.65,-6.25,1.75]))
      cands.push(3.4*Math.max(0,Math.min(1,(1.5-z)/7.5)));
    if(inRect(x,z,[2.25,4.75,-7.95,-.55]))
      cands.push(-3.6*Math.max(0,Math.min(1,(-.8-z)/7)));
    var best=null,bd=1e9;
    cands.forEach(function(y){var d=Math.abs(y-curY);if(d<bd){bd=d;best=y}});
    return bd<1.35?best:null;
  }
  /* obstacles: [x1,x2,z1,z2,y1,y2] */
  var OBST=PART_OBST.concat([
    [-12.25,-11.75,-8.1,-6.05,-.2,4.9],[-12.25,-11.75,-4.95,10.1,-.2,7],
    [-6.62,-6.38,-6,1.0,-.2,4.4],[-8.62,-8.38,-6,1.0,-.2,4.4],
    [-6.56,-6.34,-6,-.95,3.3,4.55],
    [1.88,2.02,-6.1,-.85,-3.6,.95],[4.98,5.12,-6.1,-.85,-3.6,.95],
    [9.25,11.7,-1.7,7.95,-.2,1.9],[-12,-10.95,7.55,9.7,-.2,2.5],
    [-11.7,-9.55,3.05,6.15,-.2,1.35],[-5.85,-5.25,8.35,9.05,-.2,1.6],
    [-9.9,-9.3,4.3,4.9,-.2,7],[9.3,9.9,4.3,4.9,-.2,7],
    [-11.7,-10.7,-1.8,.4,-.2,.85],
    [10.65,11.7,-7.7,-1.7,3.2,5.7],
    [1.5,3.65,-7.85,-6.35,3.2,6.2],[3.8,5.95,-7.85,-6.35,3.2,6.2],
    [6.1,8.25,-7.85,-6.35,3.2,6.2],[8.4,10.7,-7.85,-6.35,3.2,6.2],
    [2.1,8.7,-2.05,-1.05,3.2,4.6],[-9.7,-3.9,-5.65,-3.65,3.2,5.1],
    [-11.7,-10.35,-7,-1.9,3.2,5.2],[8.9,10.9,-6.9,-2.4,3.2,4.05],
    [-22.6,-13.4,-7.7,-5.65,-.2,3.2],[-13.05,-12.15,-4.9,-1.9,-.2,2.1],
    [-23.85,-23.05,-.15,2.55,-.2,.9],
    [-9.1,-4.9,-4,-1.65,-3.8,-2.2],[-10.6,-4.4,-7.7,-6.25,-3.8,-2.4],
    [-3.1,.9,-7.7,-5.55,-3.8,-1.1],[5.9,9.7,-7.7,-5.6,-3.8,-1.0],
    [10.15,11.7,-3.9,-1.3,-3.8,-1.2],[-11.7,-7.5,-.7,3.9,-3.8,-1.1],
    [-5.1,-1.3,1.1,4.1,-3.8,-2.2],[.1,4.7,2.3,4.9,-3.8,-2.9],
    [5.3,11.1,1.7,4.3,-3.8,-.7],[-.35,1.75,-5.5,1.3,-3.8,-1.2],
    [-6.3,-5.7,.3,.9,-3.8,0],[5.7,6.3,.3,.9,-3.8,0],
    [-6.2,6.2,7.35,8.45,-3.8,-2.95],[10.35,11.45,7.05,8.15,-3.8,-2.0],
    [1.9,5.3,6.85,9.75,-.2,1.1],[-23.2,-18.4,-2.2,2.6,-.2,1.2],
    [-16.6,-15.4,1.1,2.3,-.2,2.2],[-14.8,-13.6,1.1,2.3,-.2,2.2],
    [-3.7,-0.9,-7.4,-3.9,3.2,4.9],[-19.4,-17.6,4.55,5.65,-.2,2.6],
    /* outer walls: facade glass, east, north, boxing glass with
       its outdoor door gap, outdoor walls, basement south/west */
    [-12.2,12.2,9.8,10.2,-.2,7],[11.9,12.3,-8.2,10.2,-3.8,7],
    [-12.2,12.2,-8.35,-7.95,-3.8,7],
    [-24.2,-14.2,2.85,3.15,-.2,4.6],[-12.8,-11.8,2.85,3.15,-.2,4.6],
    [-23.8,-12.2,6.45,6.8,-.2,2.6],[-23.9,-23.55,3.0,6.8,-.2,2.6],
    [-12.5,-12.2,3.0,6.8,-.2,2.6],
    [-12.2,12.2,9.95,10.35,-3.8,0],[-12.35,-11.95,-8.2,10.2,-3.8,0],
    [-24.35,-23.95,-8.2,3.2,-.2,4.9],[-24.2,-11.8,-8.35,-7.95,-.2,4.9]
  ]);
  function collides(x,z,y){
    var r=.34;
    for(var i=0;i<OBST.length;i++){
      var o=OBST[i];
      if(y+1.62<o[4]||y+.25>o[5])continue;
      if(x>o[0]-r&&x<o[1]+r&&z>o[2]-r&&z<o[3]+r)return true;
    }
    return false;
  }
  function tryMove(nx,nz){
    var y=regionHeight(nx,nz,player.y);
    if(y===null||collides(nx,nz,y))return false;
    player.x=nx;player.z=nz;player.targetY=y;
    return true;
  }
  function movePlayer(dx,dz){
    if(!tryMove(player.x+dx,player.z+dz)){
      if(!tryMove(player.x+dx,player.z))tryMove(player.x,player.z+dz);
    }
  }
  function teleport(x,z,y,yaw,pitch){
    player.x=x;player.z=z;player.y=y;player.targetY=y;
    player.yaw=yaw;player.pitch=pitch==null?-.02:pitch;
    updateZone(true);
  }
  /* rooms + zone label + minimap */
  var EQ_ROOM={treadmill:"warmup",bike:"cardio",boxing:"boxing",
    bench:"machines",dumbbell:"machines",lat:"machines",cable:"machines",
    pecdeck:"machines",squat:"strength",legpress:"strength",
    deadlift:"strength",cali:"strength"};
  function roomOf(x,z,y){
    if(y>2.6)return x<-.5?"cardio":(z<-6.25?"showers":"lockers");
    if(y<-2.4)return z<.9?"machines":"strength";
    if(x<-12)return z>3.2?"outdoor":"boxing";
    if(x>6.2&&z>-1.6)return "warmup";
    if(z>1.9)return "entrance";
    return "corridor";
  }
  var ROOM_AR={entrance:"المدخل — المكملات والاستقبال",
    warmup:"قاعة التسخين — أجهزة الجري",
    corridor:"الممر — الدروج، باب البوكس، والهبطة للقبو",
    boxing:"قاعة البوكس — الطابيات والأكياس",
    cardio:"الطابق العلوي — قاعة الكارديو",
    lockers:"الطابق العلوي — الخزانات",
    showers:"الطابق العلوي — الدوش",
    machines:"القبو — قاعة الماكينات",
    strength:"القبو — بلاصة القوة والأوزان",
    outdoor:"الفضاء الخارجي — عشب اصطناعي وإطار العقلة"};
  var zoneEl=$("ironZonePill"),lastZone="";
  function zoneName(){
    var x=player.x,z=player.z,y=player.y;
    if(inRect(x,z,[-8.35,-6.65,-6.25,1.75])&&y>.25&&y<3.2)return "الدروج للطابق العلوي";
    if(inRect(x,z,[2.25,4.75,-7.95,-.55])&&y<-.25&&y>-3.4)return "الهبطة للقبو";
    return ROOM_AR[roomOf(x,z,y)];
  }
  function updateZone(force){
    var zn=zoneName();
    if(force||zn!==lastZone){lastZone=zn;zoneEl.innerHTML="راك في <b>"+zn+"</b>"}
  }
  var mapCtx=$("ironMinimap").getContext("2d");
  function drawMinimap(){
    var W=236,H=192;mapCtx.clearRect(0,0,W,H);
    function mx(x){return (x+24.6)/37.2*W}
    function mz(z){return (z+8.6)/19.4*H}
    function rect(x1,z1,x2,z2,fill,stroke){
      mapCtx.fillStyle=fill;mapCtx.fillRect(mx(x1),mz(z1),mx(x2)-mx(x1),mz(z2)-mz(z1));
      if(stroke){mapCtx.strokeStyle=stroke;mapCtx.lineWidth=2;
        mapCtx.strokeRect(mx(x1),mz(z1),mx(x2)-mx(x1),mz(z2)-mz(z1))}
    }
    function wall(x1,z1,x2,z2){
      mapCtx.strokeStyle="rgba(255,255,255,.95)";mapCtx.lineWidth=4;
      mapCtx.beginPath();mapCtx.moveTo(mx(x1),mz(z1));mapCtx.lineTo(mx(x2),mz(z2));mapCtx.stroke();
    }
    function doorGap(x,z){
      mapCtx.fillStyle="#f0c800";mapCtx.beginPath();
      mapCtx.arc(mx(x),mz(z),4.5,0,7);mapCtx.fill();
    }
    var floor=player.y>1.7?"upper":player.y<-1?"basement":"ground";
    if(floor==="ground"){
      rect(-24,-8,-12,3,"rgba(140,29,22,.45)","rgba(255,255,255,.8)");
      rect(-23.6,3.7,-12.4,6.5,"rgba(46,160,67,.5)","rgba(255,255,255,.8)");
      rect(-12,1.9,6.2,10,"rgba(240,200,0,.20)");
      rect(6.2,-1.6,12,10,"rgba(127,180,255,.38)");
      rect(-12,-8,6.2,1.9,"rgba(255,255,255,.10)");
      rect(-11.9,3.2,-9.7,6,"rgba(255,255,255,.3)");
      rect(-8.5,-6,-6.5,1.5,"rgba(255,255,255,.28)");
      rect(2,-7.9,5,-.8,"rgba(0,0,0,.55)");
      wall(-12,1.9,-8.35,1.9);wall(-6.65,1.9,-3.45,1.9);wall(-1.55,1.9,6.2,1.9);
      wall(6.2,-1.6,6.2,6.05);wall(6.2,7.95,6.2,10);wall(6.2,-1.6,12,-1.6);
      wall(-12,-8,-12,-6.05);wall(-12,-4.95,-12,3);
      wall(-24,3,-14.2,3);wall(-12.8,3,-12,3);
      doorGap(-7.5,1.9);doorGap(-2.5,1.9);doorGap(6.2,7);doorGap(-12,-5.5);doorGap(-13.5,3);
      mapCtx.fillStyle="#fff";mapCtx.font="700 14px Arial";mapCtx.textAlign="center";
      mapCtx.fillText("BOXING",mx(-18),mz(-2.4));
      mapCtx.fillText("OUT",mx(-18),mz(5.1));
      mapCtx.fillText("ENTRY",mx(-3),mz(8.6));
      mapCtx.fillText("WARM",mx(9.1),mz(4.4));
    }else if(floor==="upper"){
      rect(-12,-8,-.5,-.95,"rgba(127,180,255,.32)");
      rect(-.5,-6.25,12,-.95,"rgba(240,200,0,.18)");
      rect(-.5,-8,12,-6.25,"rgba(160,210,230,.45)");
      rect(10.6,-7.6,11.9,-1.8,"rgba(255,255,255,.35)");
      wall(-.5,-8,-.5,-3.05);wall(-.5,-1.55,-.5,-.95);
      wall(-.5,-6.25,.55,-6.25);wall(1.85,-6.25,11.3,-6.25);
      wall(-12,-.95,12,-.95);
      doorGap(-.5,-2.3);doorGap(1.2,-6.25);
      mapCtx.fillStyle="#fff";mapCtx.font="700 14px Arial";mapCtx.textAlign="center";
      mapCtx.fillText("CARDIO",mx(-6.5),mz(-4.2));
      mapCtx.fillText("LOCKER",mx(6),mz(-3.6));
      mapCtx.fillText("SHOWER",mx(6.5),mz(-7.1));
    }else{
      rect(-12,-8,12,.9,"rgba(190,220,235,.26)");
      rect(-12,.9,12,10,"rgba(240,200,0,.16)");
      wall(-12,.9,-5.45,.9);wall(-3.55,.9,3.85,.9);wall(5.75,.9,12,.9);
      doorGap(-4.5,.9);doorGap(4.8,.9);
      mapCtx.fillStyle="#fff";mapCtx.font="700 14px Arial";mapCtx.textAlign="center";
      mapCtx.fillText("IRON",mx(0),mz(-3.4));
      mapCtx.fillText("STRONG",mx(0),mz(5.4));
    }
    EQ.forEach(function(e){
      var ef=e.pos[2]>1.7?"upper":e.pos[2]<-1?"basement":"ground";
      if(ef!==floor)return;
      var st=state.status[e.id].st;
      mapCtx.fillStyle=st==="free"?"#00c853":st==="part"?"#f0c800":"#e10600";
      mapCtx.beginPath();mapCtx.arc(mx(e.pos[0]),mz(e.pos[1]),5,0,7);mapCtx.fill();
    });
    var px=mx(player.x),pz=mz(player.z);
    var fx=-Math.sin(player.yaw),fz=-Math.cos(player.yaw);
    mapCtx.fillStyle="#fff";mapCtx.strokeStyle="#111";mapCtx.lineWidth=2;
    mapCtx.beginPath();
    mapCtx.moveTo(px+fx*13,pz+fz*13);
    mapCtx.lineTo(px-fz*7-fx*6,pz+fx*7-fz*6);
    mapCtx.lineTo(px+fz*7-fx*6,pz-fx*7-fz*6);
    mapCtx.closePath();mapCtx.fill();mapCtx.stroke();
  }

  /* ---------- input: drag look, dual analog, arrows/WASD, picking ----------
     PC: arrow keys (or WASD) walk, mouse drag turns the head.
     Phone: left analog walks, right analog turns the head.
     Nothing moves while the fullscreen/landscape gate is closed. */
  var dragging=null,joyVec={x:0,y:0},lookVec={x:0,y:0},keys={};
  canvas.addEventListener("pointerdown",function(ev){
    if(!gateOpen)return;
    if(ev.pointerType==="touch")stage.classList.add("touch");
    dragging={x:ev.clientX,y:ev.clientY,moved:0,t:performance.now()};
    canvas.setPointerCapture(ev.pointerId);
  });
  canvas.addEventListener("pointermove",function(ev){
    if(!dragging||!gateOpen)return;
    var dx=ev.clientX-dragging.x,dy=ev.clientY-dragging.y;
    dragging.moved+=Math.abs(dx)+Math.abs(dy);
    player.yaw-=dx*.0042;
    player.pitch=Math.max(-1.05,Math.min(1.05,player.pitch-dy*.0042));
    dragging.x=ev.clientX;dragging.y=ev.clientY;
  });
  canvas.addEventListener("pointerup",function(ev){
    if(!dragging)return;
    var wasClick=dragging.moved<8&&performance.now()-dragging.t<450;
    dragging=null;
    if(wasClick&&gateOpen){
      var id=pick(ev);
      if(id){window.ironSelect(id);if(navigator.vibrate)navigator.vibrate(12)}
    }
  });
  canvas.addEventListener("pointercancel",function(){dragging=null});
  function bindJoy(el,knob,vec){
    var pid=null;
    function set(ev){
      var r=el.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;
      var dx=ev.clientX-cx,dy=ev.clientY-cy,max=r.width/2-14;
      var len=Math.hypot(dx,dy);
      if(len>max){dx*=max/len;dy*=max/len}
      knob.style.transform="translate("+dx+"px,"+dy+"px)";
      vec.x=dx/max;vec.y=dy/max;
    }
    function end(ev){
      if(ev.pointerId!==pid)return;pid=null;vec.x=0;vec.y=0;
      knob.style.transform="";
    }
    el.addEventListener("pointerdown",function(ev){
      if(!gateOpen)return;
      stage.classList.add("touch");
      pid=ev.pointerId;el.setPointerCapture(pid);set(ev);ev.preventDefault();
    });
    el.addEventListener("pointermove",function(ev){if(ev.pointerId===pid&&gateOpen)set(ev)});
    el.addEventListener("pointerup",end);
    el.addEventListener("pointercancel",end);
  }
  bindJoy($("ironJoy"),$("ironKnob"),joyVec);
  bindJoy($("ironJoyLook"),$("ironKnobLook"),lookVec);
  window.addEventListener("keydown",function(ev){
    if(!active||!gateOpen)return;
    var tag=(ev.target&&ev.target.tagName)||"";
    if(tag==="INPUT"||tag==="TEXTAREA"||tag==="SELECT")return;
    var k=ev.key.toLowerCase();
    if(["w","a","s","d","arrowup","arrowdown","arrowleft","arrowright"].indexOf(k)>=0){
      keys[k]=true;ev.preventDefault();
    }
    if(k==="shift")keys.shift=true;
  });
  window.addEventListener("keyup",function(ev){
    var k=ev.key.toLowerCase();keys[k]=false;if(k==="shift")keys.shift=false;
  });

  var ray=new THREE.Raycaster(),pointer=new THREE.Vector2();
  function pick(ev){
    var r=canvas.getBoundingClientRect();
    pointer.x=((ev.clientX-r.left)/r.width)*2-1;
    pointer.y=-((ev.clientY-r.top)/r.height)*2+1;
    ray.setFromCamera(pointer,camera);
    var hits=ray.intersectObjects(pickMeshes.length?pickMeshes:Object.values(pickGroups),true);
    for(var i=0;i<hits.length;i++){
      var id=hits[i].object.userData.eqId;
      if(id&&EQ_ROOM[id]===roomOf(player.x,player.z,player.y))return id;
    }
    return null;
  }
  var hoverTick=0;
  canvas.addEventListener("pointermove",function(ev){
    if(ev.pointerType!=="mouse"||dragging)return;
    var now=performance.now();if(now-hoverTick<90)return;hoverTick=now;
    canvas.style.cursor=pick(ev)?"pointer":"grab";
  });

  /* markers */
  var markerEls={};
  function projectMarkers(){
    if(!markerEls._built||!markerEls[EQ[0].id]||!markerEls[EQ[0].id].isConnected){
      markerEls={_built:true};
      document.querySelectorAll("[data-mk]").forEach(function(el){markerEls[el.dataset.mk]=el});
    }
    var w=stage.clientWidth,h=stage.clientHeight,v=new THREE.Vector3();
    camera.updateMatrixWorld();
    EQ.forEach(function(e){
      var el=markerEls[e.id];if(!el)return;
      var floorOk=EQ_ROOM[e.id]===roomOf(player.x,player.z,player.y);
      var dist=Math.hypot(e.pos[0]-camera.position.x,e.pos[1]-camera.position.z);
      v.set(e.pos[0],e.pos[2]+2.3,e.pos[1]).project(camera);
      var behind=!floorOk||dist>19||!isFinite(v.x+v.y+v.z)||v.z>1||v.x<-1.05||v.x>1.05||v.y<-1.05||v.y>1.05;
      el.style.opacity=behind?"0":"1";
      el.style.pointerEvents=behind?"none":"auto";
      if(!behind){el.style.left=((v.x*.5+.5)*w)+"px";el.style.top=((-v.y*.5+.5)*h)+"px"}
    });
  }

  /* status sync */
  var STATUS_COLOR={free:0x00c853,part:0xf0c800,busy:0xe10600};
  function syncStatus(){
    EQ.forEach(function(e){
      var c=STATUS_COLOR[state.status[e.id].st];
      leds[e.id].material.color.setHex(c);
      leds[e.id].material.emissive.setHex(c);
    });
  }
  syncStatus();

  /* resize */
  function resize(){
    var w=stage.clientWidth,h=stage.clientHeight;
    if(!w||!h)return;
    renderer.setSize(w,h,false);
    camera.aspect=w/h;
    var a=w/h;
    camera.fov=a<.75?76:a<1.1?72:68;
    camera.updateProjectionMatrix();
  }
  if(window.ResizeObserver)new ResizeObserver(resize).observe(stage);
  window.addEventListener("resize",resize);
  resize();updateZone(true);
  $("ironCross").style.display="block";

  /* render loop */
  var clock=new THREE.Clock(),firstFrame=true,lastW=0,lastH=0,lastFrame=0,mapTick=0;
  function loop(now){
    requestAnimationFrame(loop);
    if(!active||!gateOpen)return;
    if(now&&now-lastFrame<(software?700:16))return;
    lastFrame=now||performance.now();
    if(stage.clientWidth!==lastW||stage.clientHeight!==lastH){
      lastW=stage.clientWidth;lastH=stage.clientHeight;resize();
    }
    var dt=Math.min(clock.getDelta(),.05),t=clock.elapsedTime;
    {
      {
        if(Math.abs(lookVec.x)>.04||Math.abs(lookVec.y)>.04){
          player.yaw-=lookVec.x*dt*2.3;
          player.pitch=Math.max(-1.05,Math.min(1.05,player.pitch-lookVec.y*dt*1.7));
        }
        var fwd=-joyVec.y,str=joyVec.x;
        if(keys.w||keys.arrowup)fwd+=1;
        if(keys.s||keys.arrowdown)fwd-=1;
        if(keys.d||keys.arrowright)str+=1;
        if(keys.a||keys.arrowleft)str-=1;
        var mag=Math.hypot(fwd,str);
        if(mag>.04){
          var cl=Math.min(1,mag),speed=(keys.shift?4.7:2.75)*cl;
          fwd=fwd/mag*cl;str=str/mag*cl;
          var fx=-Math.sin(player.yaw),fz=-Math.cos(player.yaw);
          var rx=Math.cos(player.yaw),rz=-Math.sin(player.yaw);
          movePlayer((fx*fwd+rx*str)*speed*dt,(fz*fwd+rz*str)*speed*dt);
          player.moving=Math.min(1,player.moving+dt*6);
        }else player.moving=Math.max(0,player.moving-dt*6);
      }
      if(player.targetY==null)player.targetY=player.y;
      player.y+=(player.targetY-player.y)*Math.min(1,dt*9);
      if(!reduced&&player.moving>0)player.bob+=dt*9*player.moving;
      var bobY=reduced?0:Math.sin(player.bob)*.028*player.moving;
      camera.position.set(player.x,player.y+EYE+bobY,player.z);
      camera.rotation.set(player.pitch,player.yaw,0);
      updateZone(false);
      selRing.visible=EQ_ROOM[state.sel]===roomOf(player.x,player.z,player.y);
      if(now-mapTick>140){mapTick=now;drawMinimap()}
    }
    if(!reduced){
      var bs=1+Math.sin(t*3.4)*.12;
      Object.keys(leds).forEach(function(id){
        leds[id].scale.setScalar(id===state.sel?bs*1.5:1);
      });
      selRing.material.opacity=.6+Math.sin(t*3.4)*.3;
      bags.forEach(function(b){
        var s=state.status.boxing;
        var amp=s&&b.idx<s.busy?.15:.028;
        b.pivot.rotation.x=Math.sin(t*2.25+b.phase)*amp;
        b.pivot.rotation.z=Math.sin(t*1.75+b.phase)*amp*.6;
      });
      belts.forEach(function(b){
        var s=state.status.treadmill;
        if(s&&b.idx<s.busy&&b.mat.map)b.mat.map.offset.y-=dt*1.6;
      });
      bikeWheels.forEach(function(b){
        var s=state.status.bike;
        if(s&&b.idx<s.busy)b.wheel.rotation.x-=dt*7;
      });
      if(fanBlades)fanBlades.rotation.y+=dt*5.2;
    }
    renderer.render(scene,camera);
    projectMarkers();
    if(firstFrame){
      firstFrame=false;
      renderer.shadowMap.needsUpdate=true;
      $("ironLoading").classList.add("gone");
      drawMinimap();
    }
  }
  loop();

  api={
    reset:function(){teleport(-6.8,9.2,0,.18)},
    /* step forward/back on the floor — never a camera zoom or flight */
    zoom:function(f){
      if(!gateOpen)return;
      var dir=f<1?1:-1,fx=-Math.sin(player.yaw),fz=-Math.cos(player.yaw);
      movePlayer(fx*dir*1.15,fz*dir*1.15);
    },
    syncStatus:syncStatus,
    select:function(id){placeSelection(id)},
    stopInput:function(){
      keys={};joyVec.x=0;joyVec.y=0;lookVec.x=0;lookVec.y=0;dragging=null;
      var k1=$("ironKnob"),k2=$("ironKnobLook");
      if(k1)k1.style.transform="";if(k2)k2.style.transform="";
    },
    refresh:function(){resize();markerEls={};updateZone(true);drawMinimap()}
  };
  window.__iron3d=api;
}

/* ---------- wiring ---------- */
var uiReady=false;
function initUI(){
  if(uiReady)return;uiReady=true;
  renderFilters();
  var slider=$("ironSlider");
  slider.addEventListener("input",function(){state.live=false;updateSim(parseInt(slider.value,10))});
  var d=new Date(),m=d.getHours()*60+d.getMinutes();
  slider.value=Math.max(360,Math.min(1320,m));
  updateSim(m);
  setInterval(function(){
    if(state.live&&active){var n=new Date();updateSim(n.getHours()*60+n.getMinutes())}
  },30000);
}
window.ironOnView=function(v){
  active=(v==="ironverse");
  if(active){
    initUI();
    /* the 3D itself starts only once the gate opens: fullscreen
       on PC, fullscreen + landscape on a phone */
    requestAnimationFrame(updateGate);
  }else if(api)api.stopInput();
};
})();

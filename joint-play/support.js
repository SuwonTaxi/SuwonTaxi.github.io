
(function(){
 let gl
 try{gl=document.createElement("canvas").getContext("webgl2")}catch{}
 if(gl){gl.getExtension("WEBGL_lose_context")?.loseContext();return}
 const msg=document.createElement("div")
 msg.id="glSupport"
 msg.setAttribute("role","alert")
 msg.style.cssText="position:fixed;z-index:2147483646;inset:0;background:#0c1724;color:#f1f6fb;padding:14vh 9vw;line-height:1.85;word-break:keep-all;overflow:auto"
 msg.innerHTML='<span style="color:#ffcb65">수원택시</span><h1>3D 화면을 열 수 없어요</h1><p>이 브라우저에서 WebGL 2를 사용할 수 없습니다.<br>PC에서 그래픽 가속을 켠 뒤 브라우저를 다시 시작하거나 다른 브라우저에서 열어 주세요.</p><a style="color:#75f4dc" href="../index.html">지역 선택으로 돌아가기</a>'
 document.body.appendChild(msg)
})()

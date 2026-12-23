window.addEventListener('error',function(){
 const e=document.getElementById('err')
 e.hidden=false
 e.innerHTML='3D 장면을 열지 못했습니다. 인터넷 연결과 브라우저의 WebGL 및 하드웨어 가속 설정을 확인해 주세요.<br><a href="../">시작 화면으로 돌아가기</a>'
},true)

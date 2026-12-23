function loadFailed(){document.getElementById('splash').hidden=false;document.getElementById('status').textContent='불러오지 못했습니다. 모든 파일의 압축을 풀고 WebGL을 지원하는 최신 PC 브라우저에서 다시 열어 주세요.'}
window.addEventListener('error',e=>{if(e.target?.tagName==='SCRIPT'||e.error)loadFailed()},true)
window.addEventListener('unhandledrejection',loadFailed)
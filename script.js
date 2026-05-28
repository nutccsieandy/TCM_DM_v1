const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
navToggle.addEventListener('click', () => navLinks.classList.toggle('open'));

const tempData = [18.5, 19.2, 21.4, 24.7, 28.2, 30.4, 26.8, 24.7];
const humData = [49, 51, 53, 55, 58, 62, 59, 55];

const ctx = document.getElementById('envChart');
new Chart(ctx, {
  type: 'line',
  data: {
    labels: ['08:00','09:00','10:00','11:00','12:00','13:00','14:00','15:00'],
    datasets: [
      { label: '溫度 °C', data: tempData, tension: .35, borderWidth: 3 },
      { label: '濕度 %', data: humData, tension: .35, borderWidth: 3 }
    ]
  },
  options: {
    responsive: true,
    plugins: { legend: { labels: { color: '#fff', font: { size: 15 } } } },
    scales: {
      x: { ticks: { color: '#dbeafe' }, grid: { color: 'rgba(255,255,255,.08)' } },
      y: { ticks: { color: '#dbeafe' }, grid: { color: 'rgba(255,255,255,.08)' } }
    }
  }
});

function updateMockStatus(){
  const temp = (22 + Math.random() * 9).toFixed(1);
  const hum = Math.round(50 + Math.random() * 18);
  document.getElementById('tempNow').textContent = `${temp}°C`;
  document.getElementById('humNow').textContent = `${hum}%`;
  document.getElementById('dashTemp').textContent = temp;
  const advice = document.getElementById('aiAdvice');
  if(Number(temp) >= 30){
    advice.textContent = '溫度進入警戒區，建議立即啟動風扇降溫，確認倉儲通風，並優先檢查當歸與炙甘草保存狀態。';
  }else{
    advice.textContent = '目前環境穩定，建議維持例行巡檢，並確認展示箱通風口未被遮蔽。';
  }
}
setInterval(updateMockStatus, 6000);

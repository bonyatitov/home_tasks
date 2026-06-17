(function() {
  // Входные данные
  const addressLat = 10;
  const addressLong = 20;
  const positionLat = 14;
  const positionLong  = 17;


  const R = 6371; // радиус Земли в километрах
    
  // Переводим градусы в радианы
  const lat1 = addressLat * Math.PI / 180;
  const lon1 = addressLong * Math.PI / 180;
  const lat2 = positionLat * Math.PI / 180;
  const lon2 = positionLong * Math.PI / 180;
    
  // Разница координат
  const dLat = lat2 - lat1;
  const dLon = lon2 - lon1;
    
  // Формула Гаверсинусов
  const a = Math.sin(dLat/2) ** 2 +
            Math.cos(lat1) * Math.cos(lat2) *
            Math.sin(dLon/2) ** 2;
    
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    
  const distance = R * c;

  // Ответ
  console.log(distance);
})()
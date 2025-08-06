async function fetchPrayerTimes(lat, lon) {
  const url = `https://api.aladhan.com/v1/timings?latitude=${lat}&longitude=${lon}&method=2`;

  try {
    const response = await fetch(url);
    const data = await response.json();
    const times = data.data.timings;

    document.getElementById("prayer-times").innerHTML = `
      <p><strong>الفجر:</strong> ${times.Fajr}</p>
      <p><strong>الشروق:</strong> ${times.Sunrise}</p>
      <p><strong>الظهر:</strong> ${times.Dhuhr}</p>
      <p><strong>العصر:</strong> ${times.Asr}</p>
      <p><strong>المغرب:</strong> ${times.Maghrib}</p>
      <p><strong>العشاء:</strong> ${times.Isha}</p>
    `;
  } catch (error) {
    document.getElementById("region-name").textContent = "حدث خطأ أثناء جلب المواقيت.";
  }
}

async function getLocationName(lat, lon) {
  try {
    const response = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lon}`
    );
    const data = await response.json();

    const city = data.address.city || data.address.town || data.address.village || '';
    const state = data.address.state || '';
    const country = data.address.country || '';

    const locationName = `${country}${state ? '، ' + state : ''}${city ? '، ' + city : ''}`;
    document.getElementById("region-name").textContent = locationName;
  } catch (error) {
    document.getElementById("region-name").textContent = "تعذر جلب اسم الموقع.";
    console.error(error);
  }
}

function displayDateInArabic() {
  const now = new Date();

  const days = ['الأحد','الإثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
  const months = ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];

  const day = days[now.getDay()];
  const date = now.getDate();
  const month = months[now.getMonth()];
  const year = now.getFullYear();

  const fullDate = `${day}، ${date} ${month} ${year}`;
  document.getElementById("current-date").textContent = fullDate;
}

function getLocationAndShowTimes() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;

        fetchPrayerTimes(lat, lon);
        getLocationName(lat, lon);
        displayDateInArabic();
      },
      () => {
        document.getElementById("region-name").textContent = "تعذر الحصول على الموقع.";
      }
    );
  } else {
    document.getElementById("region-name").textContent = "المتصفح لا يدعم تحديد الموقع.";
  }
}

window.onload = getLocationAndShowTimes;
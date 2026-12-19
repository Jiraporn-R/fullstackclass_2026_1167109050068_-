document.addEventListener('DOMContentLoaded', () => {

  // --- Feature 1: ระบบเลือกแท็บด้านบน (Top Navigation Tabs) ---
  const tabButtons = document.querySelectorAll('.tab-btn');
  const cvSections = document.querySelectorAll('.cv-section');

  tabButtons.forEach(tab => {
    tab.addEventListener('click', () => {
      tabButtons.forEach(btn => btn.classList.remove('active'));
      tab.classList.add('active');

      const target = tab.getAttribute('data-target');

      cvSections.forEach(section => {
        if (target === 'all' || section.getAttribute('data-section') === target) {
          section.classList.remove('hidden');
        } else {
          section.classList.add('hidden');
        }
      });
    });
  });

  // --- Feature 2 (ส่วนที่ 1): ปุ่ม Print / PDF มุมขวาบน ---
  const printBtn = document.getElementById('printBtn');
  printBtn.addEventListener('click', () => {
    window.print();
  });

  // --- Feature 2 (ส่วนที่ 2): คลิกคัดลอกข้อมูลติดต่อ ---
  const copyItems = document.querySelectorAll('.copy-item');
  const toast = document.getElementById('toast');
  let toastTimeout;

  copyItems.forEach(item => {
    item.addEventListener('click', () => {
      const textToCopy = item.getAttribute('data-copy');
      
      navigator.clipboard.writeText(textToCopy).then(() => {
        toast.textContent = `คัดลอก "${textToCopy}" เรียบร้อยแล้ว`;
        toast.classList.add('show');

        clearTimeout(toastTimeout);
        toastTimeout = setTimeout(() => {
          toast.classList.remove('show');
        }, 2500);
      });
    });
  });


  // --- Feature 3: ตรวจสอบข้อมูลฟอร์มติดต่อ (Contact Form Validation) ---
  const contactMessage = document.getElementById('contactMessage');
  const charCounter = document.getElementById('charCounter');
  const MAX_LENGTH = 300;

  if (contactMessage && charCounter) {
    contactMessage.addEventListener('input', () => {
      if (contactMessage.value.length > MAX_LENGTH) {
        contactMessage.value = contactMessage.value.slice(0, MAX_LENGTH);
        alert(`ข้อความต้องไม่เกิน ${MAX_LENGTH} ตัวอักษร`);
      }

      const currentLength = contactMessage.value.length;
      charCounter.textContent = `${currentLength} / ${MAX_LENGTH} ตัวอักษร`;

      if (currentLength === MAX_LENGTH) {
        charCounter.classList.add('over-limit');
      } else {
        charCounter.classList.remove('over-limit');
      }
    });
  }

  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('contactName').value.trim();
      const email = document.getElementById('contactEmail').value.trim();
      const subject = document.getElementById('contactSubject').value.trim();
      const message = document.getElementById('contactMessage').value.trim();

      if (!name || !email || !subject || !message) {
        alert('กรุณากรอกข้อมูลให้ครบถ้วน');
        return;
      }

      if (message.length > 300) {
        alert('กรุณากรอกข้อความไม่เกิน 300 ตัวอักษร');
        return;
      }

      alert('ส่งข้อความเสร็จสิ้น');
      contactForm.reset();
      if (charCounter) {
        charCounter.textContent = '0 / 300 ตัวอักษร';
        charCounter.classList.remove('over-limit');
      }
    });
  }

});
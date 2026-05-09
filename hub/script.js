const bookingForm = document.querySelector(".booking-form");
const submitBtn = document.querySelector(".btn-submit button");

bookingForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const originalText = submitBtn.innerHTML;
  submitBtn.innerHTML = "⏳ Đang quét tài xế quanh đây...";
  submitBtn.style.backgroundColor = "#888";
  submitBtn.disabled = true;

  setTimeout(() => {
    submitBtn.innerHTML = "✅ Đã tìm thấy tài xế!";
    submitBtn.style.backgroundColor = "#28a745";

    setTimeout(() => {
      submitBtn.innerHTML = originalText;
      submitBtn.style.backgroundColor = "#4caf50";
      submitBtn.disabled = false;
      bookingForm.reset();
    }, 2000);
  }, 3000);
});

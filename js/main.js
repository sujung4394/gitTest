// 각 항목에 마우스가 올라가면 콘솔에 어떤 항목인지 표시 (선택적 인터랙션)
document.querySelectorAll(".item").forEach((el) => {
  el.addEventListener("mouseenter", () => {
    console.log(`${el.dataset.label} 항목에 호버됨`);
  });
});

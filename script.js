const bloggerText = document.querySelector(".blogger-text");
const leftBar = document.querySelector(".left-bar");
const reverseText = document.querySelector(".reverse-text");
const addBtn = document.querySelector(".add-btn");
const nameInput = document.querySelector(".name-input");
const blogInput = document.querySelector(".blog-input");
const mainInf = document.querySelector(".main-inf");
const imageInput = document.querySelector(".image-input");
const imageProfile = document.querySelector(".image-profile");

bloggerText.addEventListener("click", () => {
  leftBar.classList.remove("hide");
});
reverseText.addEventListener("click", () => {
  leftBar.classList.add("hide");
});
addBtn.addEventListener("click", () => {
  const html = `
<div class="inf-author" style="display: flex;border-bottom: 1px solid black;padding-bottom: 5px;padding: 10px 0;align-items: center;">
        <div style="width: 150px;font-size: 16px;display: flex; justify-content: center;align-items: center;gap: 10px; ">
          <img width="30px" style="border-radius: 50%; " src="${imageInput.value}" alt="">
          ${nameInput.value}</div>
        <div style="width: 450px; display: flex; justify-content: center;">${blogInput.value}</div>
        <div style="width: 100px;font-size: 12px; display: flex; justify-content: center;">11 Jan 2024</div>
        <div class="deleting" style="width: 100px;display: flex; justify-content: center;">X</div>
      </div>
`;
  mainInf.insertAdjacentHTML("beforeend", html);
  nameInput.value = "";
  blogInput.value = "";

  const deleting = mainInf.lastElementChild.querySelector(".deleting");

  deleting.addEventListener("click", () => {
    deleting.closest(".inf-author").remove();
  });
});

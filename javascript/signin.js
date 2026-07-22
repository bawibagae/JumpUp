document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.querySelector("#loginForm");
  const userIdInput = document.querySelector("#username");
  const userPwInput = document.querySelector("#pw");
  const errorMsg = document.querySelector("#errorMsg");

  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const idValue = userIdInput.value.trim();
    const pwValue = userPwInput.value.trim();

    if (!idValue || !pwValue) {
      showError("아이디와 비밀번호를 모두 입력하세요.");
      return;
    }
    Login(idValue, pwValue)
      .then((data) => {
        if (!data) {
          showError("아이디 또는 비밀번호가 올바르지 않습니다.");
          return;
        }

        localStorage.setItem("token", data.token);

        localStorage.setItem(
          "member",
          JSON.stringify({
            username: data.username,
          }),
        );

        alert("로그인 성공");

        location.href = "../index.html";
      })
      .catch((err) => {
        console.error("서버 통신 에러", err);
        showError("로그인 처리 중 오류가 발생했습니다.");
      });
  });

  function showError(message) {
    errorMsg.textContent = message;
    errorMsg.style.display = "block";
  }
});

function Login(id, pw) {
  return axios
    .post("https://jumpup.onrender.com/member/login", {
      username: id,
      password: pw,
    })
    .then((response) => {
      console.log(response.data);
      return response.data;
    })
    .catch((err) => {
      console.log(err);
      throw err;
    });
}

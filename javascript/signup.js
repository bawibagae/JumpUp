document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("form");
  const usernameInput = document.querySelector("#username");
  const emailInput = document.querySelector("#email");
  const pwInput = document.querySelector("#pw");
  const rePwInput = document.querySelector("#re-pw");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const username = usernameInput.value.trim();
    const email = emailInput.value.trim();
    const pw = pwInput.value.trim();
    const rePw = rePwInput.value.trim();

    if (pw.length < 6) {
      alert("비밀번호가 최소 6자리 이상이어야 합니다.");
      pwInput.focus();
      return;
    }

    if (pw !== rePw) {
      alert("비밀번호가 서로 일치하지 않습니다. 다시 확인해 주세요.");
      rePwInput.value = "";
      rePwInput.focus();
      return;
    }

    const signupData = {
      username: username,
      password: pw,
      email: email,
    };

    Signup(signupData)
      .then((Response) => {
        if (Response) {
          alert("회원가입이 완료되었습니다. 로그인 페이지로 이동합니다.");
          window.location.href = "signin.html";
        } else {
          alert(Response.message || "회원가입에 실패했습니다.");
        }
      })
      .catch((err) => {
        console.error("회원가입 처리 중 에러:", err);
        alert("서버 통신 중 오류가 발생했습니다.");
      });
  });
});

function Signup(data) {
  return axios
    .post("https://jumpup.onrender.com/member/register", data)
    .then((res) => res.data)
    .catch((err) => {
      console.log(err);
      throw err;
    });
}

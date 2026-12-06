
let form = document.getElementById("assessmentForm");
let result = document.getElementById("result");
if (form) {
    form.addEventListener("submit", function(event) {
        event.preventDefault();
        let q1 = document.querySelector('input[name="q1"]:checked');
        let q2 = document.querySelector('input[name="q2"]:checked');
        let q3 = document.querySelector('input[name="q3"]:checked');
        if (!q1 || !q2 || !q3) {
            result.textContent = "Please answer all questions.";
            return;
        }
        let score =
            Number(q1.value) +
            Number(q2.value) +
            Number(q3.value);
        if (score <= 4) {
            result.textContent =
                "Your responses look positive. Keep following healthy habits!";
        } else {
            result.textContent =
                "You may be experiencing some stress. Try taking time to relax and care for yourself.";
        }
    }); }
function showTip(message) {
    let tip = document.getElementById("resourceTip");
    tip.textContent = message;
}
document.getElementById("resourceTip")
tip.textContent = message;

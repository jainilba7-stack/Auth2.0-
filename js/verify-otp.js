const verifyOtpForm = document.getElementById("verifyOtpForm")

verifyOtpForm.addEventListener("submit", async (e) => {
    e.preventDefault()

    const email = document.getElementById("email").value.trim()
    const otp = document.getElementById("otp").value.trim()

    const button = verifyOtpForm.querySelector("button")
    button.disabled = true
    button.innerHTML = "verifying otp..."
    try {

        const response = await fetch(`${BASE_URL}/verify-otp`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email,
                otp
            })
        });

        const data = await response.json();

        if (response.ok) {

            alert(`Email Verified \n${data.message}`);

            setTimeout(() => {
                window.location.href = "login.html";
            }, 2000);

        } else {

            alert(`Verification Failed\n${data.message}`);

        }

    } catch (error) {

        console.log(error);

        alert("Server Error: Unable to connect with server.");

    } finally {

        button.disabled = false;
        button.innerHTML = "Verify OTP";
    }
})
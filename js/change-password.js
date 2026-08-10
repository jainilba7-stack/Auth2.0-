const changePasswordForm = document.getElementById("changePasswordForm");

changePasswordForm.addEventListener("submit", async (e) => {

    e.preventDefault();

    const oldPassword = document.getElementById("oldPassword").value.trim();
    const newPassword = document.getElementById("newPassword").value.trim();

    if (!oldPassword || !newPassword) {

        alert("Please fill all fields.");
        return;
    }

    const button = changePasswordForm.querySelector("button");

    button.disabled = true;
    button.innerHTML = "Changing Password...";

    try {

        const response = await fetch(`${BASE_URL}/change-password`, {

            method: "POST",

            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${localStorage.getItem("accessToken")}`
            },

            body: JSON.stringify({
                oldPassword,
                newPassword
            })

        });

        const data = await response.json();

        if (response.ok) {

            alert(`Password Changed Successfully\n${data.message}`);

            window.location.href = "index.html";

        } else {

            alert(`Failed\n${data.message}`);

        }

    } catch (error) {

        console.log(error);

        alert("Server Error: Unable to connect with the server.");

    } finally {

        button.disabled = false;
        button.innerHTML = "Change Password";

    }

});
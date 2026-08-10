const updateProfileForm = document.getElementById("updateProfileForm");

const user = JSON.parse(localStorage.getItem("user"));

if (!user) {

    alert("Login Required");
    window.location.href = "login.html";
}

document.getElementById("fullname").value = user.fullname;
document.getElementById("username").value = user.username;

updateProfileForm.addEventListener("submit", async (e) => {

    e.preventDefault();

    const fullname = document.getElementById("fullname").value.trim();
    const username = document.getElementById("username").value.trim();

    const button = updateProfileForm.querySelector("button");

    button.disabled = true;
    button.innerHTML = "Updating...";

    try {

        const response = await fetch(`${BASE_URL}/update-user`, {

            method: "PATCH",

            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${localStorage.getItem("accessToken")}`
            },

            body: JSON.stringify({
                fullname,
                username
            })

        });

        const data = await response.json();

        if (response.ok) {

            localStorage.setItem("user", JSON.stringify(data.data));

            alert(`Profile Updated\n${data.message}`);

            window.location.href = "index.html";

        } else {

            alert(`Update Failed\n${data.message}`);

        }

    } catch (error) {

        console.log(error);

        alert("Server Error: Unable to connect with the server.");

    } finally {

        button.disabled = false;
        button.innerHTML = "Update Profile";

    }

});
async function getUser() {
    const usernameInput = document.getElementById("usernameInput");
    const username = usernameInput.value.trim();
    const image = document.getElementById("userImage");
    const profileCard = document.getElementById("profileCard");
    const errorMessage = document.getElementById("errorMessage");
    const nameDisplay = document.getElementById("userNameDisplay");

    errorMessage.style.display = "none";
    profileCard.style.display = "none";

    if (!username) {
        alert("Please enter a username");
        return;
    }

    try {
        const response = await fetch(`https://api.github.com/users/${username}`);

        if (!response.ok) {
            throw new Error("User not found");
        }

        const data = await response.json();
        image.src = data.avatar_url;
        nameDisplay.textContent = data.name || data.login;
        profileCard.style.display = "block";

    } catch (error) {
        console.error(error);
        errorMessage.textContent = error.message;
        errorMessage.style.display = "block";
    }
}
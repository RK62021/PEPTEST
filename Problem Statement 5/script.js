const users = [
    { id: 1, name: "Alice", isActive: true, membership: "premium" },
    { id: 2, name: "Bob", isActive: false, membership: "premium" },
    { id: 3, name: "Charlie", isActive: true, membership: "basic" },
    { id: 4, name: "David", isActive: true, membership: "premium" },
    { id: 5, name: "Eve", isActive: false, membership: "basic" }
];

const activePremiumUsers = users.filter(user => 
    user.isActive === true && user.membership === "premium"
);

const resultDiv = document.getElementById("result");
resultDiv.innerHTML = "<h3>Active Premium Users:</h3>";

activePremiumUsers.forEach(user => {
    const userDiv = document.createElement("div");
    userDiv.innerHTML = `ID: ${user.id} | Name: ${user.name} | Active: ${user.isActive} | Membership: ${user.membership}`;
    resultDiv.appendChild(userDiv);
});


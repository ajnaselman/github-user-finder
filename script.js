// === Stilovi direktno u JS ===
const style = document.createElement('style');
style.textContent = `
  body {
    font-family: Arial, sans-serif;
    background: url('https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png') no-repeat center;
    background-size: 250px;
    background-color: #0d1117;
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100vh;
    margin: 0;
    color: #c9d1d9;
  }
  .container {
    background: rgba(22, 27, 34, 0.95);
    padding: 25px;
    border-radius: 12px;
    box-shadow: 0 4px 20px rgba(0,0,0,0.5);
    width: 320px;
    text-align: center;
    border: 1px solid #30363d;
  }
  h2 {
    margin-bottom: 15px;
    color: #f0f6fc;
  }
  input {
    width: 100%;
    padding: 10px;
    margin-bottom: 12px;
    border: 1px solid #30363d;
    border-radius: 6px;
    background: #161b22;
    color: #f0f6fc;
  }
  button {
    padding: 10px;
    width: 100%;
    background: #238636;
    color: #fff;
    border: none;
    border-radius: 6px;
    cursor: pointer;
    font-weight: bold;
  }
  button:hover {
    background: #2ea043;
  }
  .result {
    margin-top: 20px;
    text-align: center;
  }
  img {
    width: 90px;
    border-radius: 50%;
    margin-bottom: 10px;
    border: 2px solid #30363d;
  }
  a {
    display: inline-block;
    margin-top: 8px;
    padding: 6px 12px;
    background: #21262d;
    color: #58a6ff;
    text-decoration: none;
    border-radius: 6px;
    font-size: 14px;
  }
  a:hover {
    background: #30363d;
  }
`;
document.head.appendChild(style);

// === Glavni HTML ===
const app = document.getElementById("app");
app.innerHTML = `
  <div class="container">
    <h2>🔎 GitHub User Finder</h2>
    <input type="text" id="username" placeholder="Enter username">
    <button id="searchBtn">Search</button>
    <div class="result" id="result"></div>
  </div>
`;

document.getElementById("searchBtn").addEventListener("click", async () => {
  const username = document.getElementById("username").value;
  const resultDiv = document.getElementById("result");

  if (!username) {
    resultDiv.innerHTML = "<p>Please enter a username.</p>";
    return;
  }

  try {
    const response = await fetch(`https://api.github.com/users/${username}`);
    if (!response.ok) throw new Error("User not found");
    const data = await response.json();

    resultDiv.innerHTML = `
      <img src="${data.avatar_url}" alt="Avatar">
      <h3>${data.name || "No name provided"}</h3>
      <p>Public Repos: ${data.public_repos}</p>
      <p>Followers: ${data.followers}</p>
      <a href="${data.html_url}" target="_blank">View Profile</a>
    `;
  } catch (error) {
    resultDiv.innerHTML = `<p>User not found.</p>`;
  }
});


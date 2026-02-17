<!DOCTYPE html>
<html>
<head>
  <title>Titan</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>

  <h1>TITAN SYSTEM</h1>
  <div id="screen">Titan online.</div>

  <button onclick="command('status')">Status</button>
  <button onclick="command('ecosystem')">Ecosystem</button>

  <script src="script.js"></script>
</body>
</html>
body {
  background: black;
  color: #00ffff;
  font-family: monospace;
  text-align: center;
}
#screen {
  border: 1px solid #00ffff;
  padding: 20px;
  margin: 20px;
}
function command(type) {
  const screen = document.getElementById("screen");

  if (type === "status") {
    screen.innerText = "Titan: All systems stable.";
  }

  if (type === "ecosystem") {
    screen.innerText = "Titan: Ecosystem balance at 92%.";
  }
}

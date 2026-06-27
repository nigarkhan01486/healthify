
function calculateBMI() {
  const weight = parseFloat(document.getElementById('bmi-weight').value);
  const heightCm = parseFloat(document.getElementById('bmi-height').value);
  const resultDiv = document.getElementById('bmi-result');

  if (!weight || !heightCm || weight <= 0 || heightCm <= 0) {
    resultDiv.style.display = 'block';
    resultDiv.innerHTML = "Please enter valid values for weight and height.";
    return;
  }

  const heightM = heightCm / 100;
  const bmi = (weight / (heightM * heightM)).toFixed(1);
  let category = "";

  if (bmi < 18.5) category = "Underweight";
  else if (bmi < 24.9) category = "Normal weight";
  else if (bmi < 29.9) category = "Overweight";
  else category = "Obese";

  resultDiv.style.display = 'block';
  resultDiv.innerHTML = `<strong>Your BMI:</strong> ${bmi} (${category})`;
}

// ==========================================
// 2. MAINTENANCE CALORIE CALCULATOR LOGIC
// ==========================================
function calculateCalories() {
  const gender = document.getElementById('cal-gender').value;
  const weight = parseFloat(document.getElementById('cal-weight').value);
  const height = parseFloat(document.getElementById('cal-height').value);
  const age = parseFloat(document.getElementById('cal-age').value);
  const activity = parseFloat(document.getElementById('cal-activity').value);
  const resultDiv = document.getElementById('calorie-result');

  if (!weight || !height || !age || weight <= 0 || height <= 0 || age <= 0) {
    resultDiv.style.display = 'block';
    resultDiv.innerHTML = "Please fill out all fields with valid numbers.";
    return;
  }

  // Mifflin-St Jeor Equation for BMR
  let bmr = 0;
  if (gender === 'male') {
    bmr = 10 * weight + 6.25 * height - 5 * age + 5;
  } else {
    bmr = 10 * weight + 6.25 * height - 5 * age - 161;
  }

  const maintenanceCalories = Math.round(bmr * activity);

  resultDiv.style.display = 'block';
  resultDiv.innerHTML = `<strong>Estimated Maintenance Calories:</strong> ${maintenanceCalories} kcal/day`;
}


// ==========================================
// 3. AI ASSISTANT CHATBOT LOGIC (Your exact logic)
// ==========================================
let button = document.getElementById("send-btn");
button.addEventListener("click", sendMessage);

async function sendMessage() {
  let input = document.getElementById("user-input");
  let message = input.value;
  let chatBox = document.getElementById("chatbox");

  if (message === "") {
    return;
  }

  chatBox.innerHTML += "<p><b>You:</b> " + message + "</p>";
  input.value = "";

  // Auto-scroll chat box to bottom
  chatBox.scrollTop = chatBox.scrollHeight;

  try {
    let response = await fetch(
      "https://chatgpt-42.p.rapidapi.com/conversationgpt4-2",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-RapidAPI-Key": "b8931d58d6msh03d670aedbe46b9p14227cjsnb6f86c6236b8",
          "X-RapidAPI-Host": "chatgpt-42.p.rapidapi.com"
        },
        body: JSON.stringify({
          messages: [
            {
              role: "user",
              content: message
            }
          ],
          web_access: false
        })
      }
    );

    let data = await response.json();
    console.log(data);
    let reply =
      data.result ||
      data.message ||
      data.response ||
      data.answer ||
      JSON.stringify(data);

    chatBox.innerHTML += "<p><b>Healthify:</b> " + reply + "</p>";
  }
  catch (error) {
    console.log(error);
    chatBox.innerHTML += "<p><b>Healthify:</b> API Error</p>";
  }

  // Auto-scroll chat box to bottom again after response
  chatBox.scrollTop = chatBox.scrollHeight;
}

// Add Enter Key execution for Chat Input accessibility
document.getElementById("user-input").addEventListener("keypress", function (event) {
  if (event.key === "Enter") {
    event.preventDefault();
    sendMessage();
  }
});
const templates = {
  business: [
    "Ma u baahan tahay {topic}? Waxaan kuu haynaa adeeg tayo leh iyo qiime macquul ah. Nala soo xiriir maanta si aad faahfaahin u hesho!",
    "Ganacsigaagu wuxuu mudan yahay adeeg wanaagsan. {topic} — nala soo xiriir oo hel faahfaahin dheeraad ah.",
    "Ku soo dhawoow! Waxaan kuu fududaynay helitaanka {topic}. Fariin noo soo dir si aan kuu caawinno."
  ],
  product: [
    "Waa timid! {topic} hadda waa la heli karaa. Nala soo xiriir si aad u ogaato qiimaha iyo faahfaahinta.",
    "Wax cusub ayaa kuu diyaar ah: {topic}. La wadaag qof u baahan, nagalana soo xiriir maanta!",
    "Raadinaysay {topic}? Hadda waad heli kartaa. Faahfaahin dheeraad ah fariin noogu soo dir."
  ],
  promotion: [
    "FURSAD GAAR AH! {topic}. Dalabku wuxuu ku egyahay waqtiga aan shaacinno. Nala soo xiriir si aad faahfaahin u hesho.",
    "Qiimo-dhimis ayaa kuu diyaar ah! {topic}. Ha moogaan fursaddan — nala soo xiriir.",
    "Dalab gaar ah oo ku saabsan {topic}. Weydii qiimaha iyo shuruudaha ka hor intaadan dalban."
  ],
  engagement: [
    "Adigu maxaad ka aaminsan tahay {topic}? Fikirkaaga noogu reeb faallada hoose!",
    "Su'aal: ma dooran lahayd {topic}? Sababta noogu sheeg faallada.",
    "La wadaag saaxiib u baahan {topic}. Maxaad jeclaan lahayd inaan marka xigta ka hadalno?"
  ]
};

const topic = document.querySelector("#topic");
const category = document.querySelector("#category");
const output = document.querySelector("#output");
const counter = document.querySelector("#counter");
const message = document.querySelector("#message");

function makeCaption(random = false) {
  const subject = topic.value.trim() || "adeeggeenna";
  const choices = templates[category.value];
  const current = choices[Math.floor(Math.random() * choices.length)];
  output.value = current.replaceAll("{topic}", subject);
  updateCounter();
  message.textContent = random ? "Caption cusub ayaa la sameeyay." : "Caption-kaaga waa diyaar. Waad tafatiri kartaa.";
}

function updateCounter() {
  counter.textContent = `${output.value.length} / 1000 characters`;
}

document.querySelector("#generate").addEventListener("click", () => makeCaption(false));
document.querySelector("#surprise").addEventListener("click", () => makeCaption(true));
output.addEventListener("input", updateCounter);
document.querySelector("#copy").addEventListener("click", async () => {
  if (!output.value.trim()) {
    message.textContent = "Marka hore samee ama qor caption.";
    return;
  }
  try {
    await navigator.clipboard.writeText(output.value);
    message.textContent = "La koobiyeeyay! Hadda waad dhajin kartaa.";
  } catch {
    output.select();
    message.textContent = "Dooro qoraalka oo taabo Copy qalabkaaga.";
  }
});

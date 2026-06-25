async function translateText() {

    let text = document.getElementById("inputText").value;
    let source = document.getElementById("sourceLang").value;
    let target = document.getElementById("targetLang").value;

    if(text.trim() === ""){
        alert("Please enter text");
        return;
    }

    try{
        const response = await fetch(
            `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${source}|${target}`
        );

        const data = await response.json();

        document.getElementById("outputText").value =
            data.responseData.translatedText;

    }catch(error){
        alert("Translation Failed");
        console.error(error);
    }
}

function copyText(){

    let output = document.getElementById("outputText");

    output.select();
    document.execCommand("copy");

    alert("Copied Successfully!");
}

function speakText(){

    let text = document.getElementById("outputText").value;

    if(text.trim() === ""){
        alert("No translated text available");
        return;
    }

    let speech = new SpeechSynthesisUtterance(text);
    speech.lang = document.getElementById("targetLang").value;

    window.speechSynthesis.speak(speech);
}
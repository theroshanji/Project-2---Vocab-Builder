
// Search Elements
const wordInput = document.querySelector("#wordInput");
const searchBtn = document.querySelector("#searchBtn");
const loadingMessage = document.querySelector("#loadingMessage");
const errorMessage = document.querySelector("#errorMessage");

// Result Elements
const resultSection = document.querySelector("#resultSection");
const wordTitle = document.querySelector("#wordTitle");
const phonetic = document.querySelector("#phonetic");
const partOfSpeech = document.querySelector("#partOfSpeech");
const meaning = document.querySelector("#meaning");
const example = document.querySelector("#example");
const audioBtn = document.querySelector("#audioBtn");
const saveBtn = document.querySelector("#saveBtn");



//  SEARCH WORD FUNCTION

const searchWord = async () => {

    const word = wordInput.value.trim();

    // Empty Input Check
    if (word === "") {

        alert("Please enter a word!");

        return;
    }

    // Show Loading
    loadingMessage.classList.remove("hidden");

    // Hide Previous Error and Result
    errorMessage.classList.add("hidden");
    resultSection.classList.add("hidden");

    try {

        // Fetch API Data
        const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(word)}`);

        // Check API Response
        if (!response.ok) {

            throw new Error("Word not found!");

        }

        // Convert Response into JSON
        const data = await response.json();

        // Get Word Data
        const wordData = data[0];

        const meaningData = wordData.meanings[0];

        const definitionData = meaningData.definitions[0];


        // Show Word Details
        wordTitle.innerText = wordData.word;

        phonetic.innerText =
            wordData.phonetic || "Pronunciation not available";

        partOfSpeech.innerText = meaningData.partOfSpeech;

        meaning.innerText = definitionData.definition;

        example.innerText =
            definitionData.example || "Example not available";


        // Show Result Section
        resultSection.classList.remove("hidden");

    }

    catch (error) {

        errorMessage.innerText =
            "Word not found! Please try another word.";

        errorMessage.classList.remove("hidden");

        console.log(error);

    }

    finally {

        // Hide Loading Message
        loadingMessage.classList.add("hidden");

    }

};


// Search Button Click
searchBtn.addEventListener("click", searchWord);


// Search Using Enter Key
wordInput.addEventListener("keydown", (event) => {

    if (event.key === "Enter") {

        searchWord();

    }

});


//PRONUNCIATION FUNCTION

audioBtn.addEventListener("click", () => {

    const word = wordTitle.innerText;

    const speech = new SpeechSynthesisUtterance(word);

    speech.lang = "en-US";

    // Stop Previous Speech
    speechSynthesis.cancel();

    // Speak Word
    speechSynthesis.speak(speech);

});

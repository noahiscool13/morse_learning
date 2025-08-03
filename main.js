let wordlists = [["sea", "at", "test", "state", "see", "sat", "ease", "as", "a", "seat", "eat", "set", "east"], ["settle", "least", "all", "less", "tall", "salt", "late", "sell", "last", "else", "let", "steel", "tell"], ["she", "teeth", "shall", "has", "hat", "the", "heat", "shell", "that", "he", "these", "sheet"], ["share", "earth", "tree", "three", "hear", "heart", "start", "star", "rather", "real", "her", "here", "rest", "are", "letter", "art", "area", "ear", "street", "there"], ["horse", "rose", "too", "shoe", "store", "root", "lot", "those", "lost", "other", "short", "so", "total", "or", "roll", "hot", "oh", "to", "hole", "shore", "also", "tool"], ["clothe", "school", "cost", "clear", "character", "care", "race", "call", "scale", "cool", "close", "cat", "score", "create", "cell", "cross", "act", "select", "choose", "reach", "class", "catch", "coast", "stretch", "chart", "teach", "each", "collect", "case", "correct", "locate", "search", "car", "crease", "coat", "color"], ["one", "corn", "noon", "an", "nor", "nose", "connect", "can", "consonant", "north", "cent", "note", "control", "near", "learn", "corner", "no", "cotton", "sent", "reason", "ran", "stone", "soon", "tone", "once", "not", "season", "then", "sentence", "ocean", "son", "center", "chance", "clean", "than", "on", "sense", "lone", "ten", "enter"], ["sail", "list", "iron", "hill", "it", "oil", "shine", "noise", "listen", "nation", "notice", "silent", "is", "tire", "insect", "in", "rich", "hair", "their", "contain", "rain", "raise", "nine", "ice", "his", "lie", "thin", "science", "chair", "rise", "electric", "hit", "continent", "i", "sister", "sit", "line", "train", "air", "little", "instant", "inch", "tail", "certain", "this", "tie", "soil", "station", "rail", "either", "section", "interest", "circle", "since", "still"], ["help", "slip", "plain", "sleep", "trip", "practice", "proper", "hope", "paper", "appear", "pattern", "speech", "protect", "pair", "sharp", "stop", "process", "spell", "point", "happen", "operate", "crop", "poor", "top", "spot", "plane", "prepare", "press", "capital", "present", "step", "print", "special", "place", "shape", "planet", "repeat", "post", "pitch", "ship", "phrase", "port", "piece", "path", "plan", "separate", "pose", "open", "perhaps", "past", "person", "parent", "part", "space", "paint", "represent", "position", "plant", "pass", "people", "please", "opposite", "captain", "rope", "apple", "shop"], ["desert", "held", "direct", "island", "did", "second", "dad", "ride", "dead", "speed", "trade", "drop", "stand", "cold", "do", "soldier", "lead", "child", "spread", "add", "side", "seed", "dear", "hand", "head", "heard", "sand", "hold", "told", "spend", "deep", "decide", "period", "chord", "does", "said", "hard", "dollar", "old", "condition", "depend", "done", "dress", "idea", "stead", "had", "consider", "read", "led", "red", "dont", "road", "stood", "end", "doctor", "children", "order", "send", "death", "third", "card", "indicate", "land", "need", "dance", "radio", "record", "die", "deal", "door", "distant", "and"], ["mile", "decimal", "men", "come", "mean", "seem", "map", "determine", "million", "room", "meat", "moon", "simple", "some", "mind", "material", "me", "middle", "arm", "master", "metal", "steam", "home", "him", "similar", "mass", "smell", "modern", "mother", "dream", "man", "meet", "small", "method", "am", "time", "them", "motion", "claim", "camp", "machine", "same", "mine", "element", "complete", "miss", "made", "meant", "common", "term", "team", "atom", "came", "smile", "most", "name", "more", "poem", "animal", "month", "moment", "main", "compare", "match", "matter", "stream"], ["nothing", "dog", "game", "get", "among", "high", "organ", "garden", "gold", "charge", "age", "gone", "light", "agree", "region", "arrange", "design", "original", "grass", "log", "glass", "got", "together", "might", "paragraph", "strange", "imagine", "sing", "degree", "edge", "change", "single", "straight", "gentle", "large", "spring", "leg", "again", "danger", "length", "long", "anger", "strong", "thing", "glad", "ago", "gas", "gather", "string", "girl", "ring", "triangle", "magnet", "great", "morning", "go", "range", "against", "engine", "grand", "sight", "general", "night", "sign", "eight", "good", "segment", "egg", "song", "green", "right", "page"], ["thus", "guess", "such", "put", "plural", "produce", "sudden", "shoulder", "unit", "enough", "numeral", "solution", "round", "gun", "up", "usual", "sugar", "sure", "laugh", "count", "product", "guide", "discuss", "sun", "occur", "include", "pull", "though", "caught", "use", "through", "surprise", "should", "result", "measure", "pound", "temperature", "cloud", "natural", "mount", "noun", "our", "rule", "group", "out", "south", "minute", "touch", "huge", "run", "course", "ground", "must", "music", "could", "thousand", "human", "suit", "nature", "turn", "until", "house", "suggest", "push", "instrument", "shout", "summer", "true", "particular", "hundred", "hunt", "populate", "sound", "mouth", "success", "under", "support", "column", "loud", "cut", "continue", "much", "thought", "language", "current", "us", "molecule", "cause", "hour", "student", "picture", "mountain", "during"], ["what", "well", "will", "write", "throw", "allow", "when", "down", "low", "draw", "grew", "town", "was", "white", "world", "how", "wood", "were", "weather", "new", "west", "now", "watch", "crowd", "whose", "show", "wrote", "toward", "who", "would", "with", "power", "where", "wild", "woman", "wheel", "water", "wire", "saw", "wide", "law", "snow", "two", "own", "warm", "wonder", "women", "went", "wash", "which", "written", "wish", "cow", "weight", "win", "answer", "wear", "war", "slow", "row", "whether", "winter", "wrong", "wait", "swim", "wall", "want", "grow", "while", "wont", "wind", "whole", "we", "word", "wing", "window"], ["forward", "half", "flat", "self", "offer", "of", "floor", "fat", "differ", "friend", "find", "full", "if", "fear", "far", "fig", "free", "fish", "life", "difficult", "first", "left", "feel", "fall", "effect", "front", "feet", "fit", "often", "fraction", "four", "follow", "fair", "food", "father", "felt", "famous", "chief", "found", "from", "fruit", "afraid", "face", "field", "final", "wife", "forest", "few", "fight", "for", "office", "off", "finger", "soft", "fact", "surface", "fun", "figure", "lift", "fresh", "flow", "safe", "fast", "feed", "foot", "finish", "after", "farm", "flower", "form", "fell", "fire", "force", "fine", "fill"], ["multiply", "happy", "stay", "enemy", "way", "say", "copy", "necessary", "twenty", "always", "dry", "why", "dictionary", "yellow", "energy", "reply", "carry", "many", "system", "yes", "cry", "play", "year", "early", "you", "type", "young", "fly", "city", "melody", "party", "eye", "company", "they", "yet", "yard", "supply", "hurry", "lady", "any", "pretty", "try", "family", "lay", "pay", "only", "study", "gray", "property", "tiny", "history", "money", "century", "colony", "story", "industry", "my", "especially", "your", "country", "day", "may", "ready"], ["bar", "beat", "double", "big", "but", "base", "bone", "boy", "buy", "bell", "blood", "rub", "be", "by", "bought", "subtract", "climb", "before", "problem", "began", "blow", "bat", "bread", "broad", "bottom", "body", "busy", "between", "trouble", "bear", "bring", "bad", "tube", "been", "best", "band", "substance", "beauty", "describe", "brown", "ball", "basic", "both", "behind", "board", "about", "branch", "brought", "able", "possible", "baby", "blue", "born", "neighbor", "symbol", "table", "boat", "bird", "bright", "probable", "remember", "begin", "burn", "syllable", "build", "number", "brother", "bed", "bit", "better"], ["over", "live", "vary", "travel", "division", "cover", "valley", "invent", "wave", "level", "give", "even", "view", "never", "favor", "value", "save", "above", "love", "observe", "ever", "verb", "develop", "slave", "evening", "village", "silver", "have", "divide", "arrive", "drive", "believe", "five", "event", "move", "visit", "prove", "vowel", "river", "serve", "provide", "receive", "very", "heavy", "leave", "every", "gave", "several", "solve", "voice", "govern", "seven"], ["truck", "break", "skill", "bank", "skin", "thank", "broke", "rock", "mark", "kill", "clock", "stick", "took", "week", "thick", "like", "drink", "know", "speak", "make", "look", "talk", "pick", "knew", "keep", "market", "ask", "chick", "work", "kind", "track", "think", "back", "walk", "check", "sky", "block", "cook", "kept", "duck", "book", "neck", "spoke", "key", "black", "milk", "lake", "king", "take", "dark"], ["experiment", "suffix", "mix", "exact", "except", "next", "six", "exercise", "experience", "box", "excite", "expect", "oxygen", "example"], ["quiet", "quotient", "require", "liquid", "quite", "question", "square", "quart", "quick", "equate", "equal"], ["subject", "just", "join", "major", "jump", "job", "object", "joy"], ["size"]];


const FREQUENCY = 440;

let note_context;
let note_node;
let gain_node;
let audioContextInitialized = false;

function initializeAudioContext() {
  note_context = new AudioContext();
  note_node = note_context.createOscillator();
  gain_node = note_context.createGain();
  note_node.frequency.value = FREQUENCY.toFixed(2);
  gain_node.gain.value = 0;
  note_node.connect(gain_node);
  gain_node.connect(note_context.destination);
  note_node.start();
  audioContextInitialized = true;
}

function startNotePlaying() {
  if (!audioContextInitialized) {
    initializeAudioContext();
  }
  gain_node.gain.setTargetAtTime(0.1, 0, 0.001);
}

function stopNotePlaying() {
  if (audioContextInitialized) {
    gain_node.gain.setTargetAtTime(0, 0, 0.001);
  }
}

var DOT_TIME = 100;
var DASH_TIME = DOT_TIME * 3;
var SYMBOL_BREAK = DOT_TIME;
var LETTER_BREAK = DOT_TIME * 5;


function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

var playCounter = 0;

async function playDash(currentPlayCounter) {
  if (currentPlayCounter != playCounter) { return; }
  startNotePlaying();
  await sleep(DASH_TIME);
  stopNotePlaying();
}

async function playDot(currentPlayCounter) {
  if (currentPlayCounter != playCounter) { return; }
  startNotePlaying();
  await sleep(DOT_TIME);
  stopNotePlaying();
}


async function playLetter(letter, currentPlayCounter) {
  // console.log('playSentence with', playCounter, currentPlayCounter);
  if (!audioContextInitialized) {
    initializeAudioContext();
  }
  // console.log('playing', letter);
  for (let i = 0; i < letter.length; i++) {
    if (currentPlayCounter != playCounter) { return; }
    if (letter[i] == '-') {
      await playDash(currentPlayCounter);
    } else if (letter[i] == '.') {
      await playDot(currentPlayCounter);
    }
    await sleep(SYMBOL_BREAK);
  }
}



async function playWord(word, currentPlayCounter) {
  // console.log('playSentence with', playCounter, currentPlayCounter);
  for (let i = 0; i < word.length; i++) {
    if (currentPlayCounter != playCounter) { return; }
    await playLetter(word[i], currentPlayCounter);
    await sleep(LETTER_BREAK);
  }
}

const MORSE_MAP = {
  'a': '.-',
  'b': '-...',
  'c': '-.-.',
  'd': '-..',
  'e': '.',
  'f': '..-.',
  'g': '--.',
  'h': '....',
  'i': '..',
  'j': '.---',
  'k': '-.-',
  'l': '.-..',
  'm': '--',
  'n': '-.',
  'o': '---',
  'p': '.--.',
  'q': '--.-',
  'r': '.-.',
  's': '...',
  't': '-',
  'u': '..-',
  'v': '...-',
  'w': '.--',
  'x': '-..-',
  'y': '-.--',
  'z': '--..',
};


function convertAsciiCharToMorse(asciiChar) {
  return MORSE_MAP[asciiChar];
}

function convertAsciiWordToMorse(asciiWord) {
  return asciiWord.split('').map(convertAsciiCharToMorse);
}

let word = convertAsciiWordToMorse('sos');


function setup() {
    createCanvas(windowWidth, windowHeight);

    speed_slider = createSlider(40, 180, 100, 10);
    speed_slider.position(width - 200, 20);
    speed_slider.size(80);

    in_between_letter_mult_slider = createSlider(1, 4, 1.7, 0.1);
    in_between_letter_mult_slider.position(width - 200, 150);
    in_between_letter_mult_slider.size(80);

    background(0);
}

let index = 0;
let letter_order = "aestlhrocnipdmguwfybvkxqjz"



function pick_random_word() {
    if (Math.random() < 0.3) {
        return wordlists[index][Math.floor(Math.random() * wordlists[index].length)];
    }
    let all_words_up_to_index = wordlists.slice(0, index+1).flat();
    let random_word = all_words_up_to_index[Math.floor(Math.random() * all_words_up_to_index.length)];
    return random_word;
}

let typed_word = '';
let current_word = '';

let shown_hint = "";

let streak = 0;

let missed_word = '';

function keyPressed() {
    if (key == ' ' || key == 'Enter') {
        shown_hint = "";
        
        if (typed_word == current_word) {
            if (typed_word.length > 0) {
                streak++;
                confetti();
            }
            console.log('Correct word:', typed_word);
           
            let word = pick_random_word();
            current_word = word;
            typed_word = '';
            console.log('Playing word:', word);
            playWord(convertAsciiWordToMorse(word), 0);
            if (streak === 30) {
                index++;
                streak = 0;
            }
        } else {
            streak -= 10;
            streak = Math.max(streak, 0);
            console.log('Incorrect word:', typed_word);
            missed_word = current_word;

            let i = 0;
            let wrong_letter = '';
            while (i < typed_word.length && i < current_word.length) {
                if (typed_word[i] != current_word[i]) {
                    wrong_letter = current_word[i];
                    break;
                }
                i++;
            }

            if (i >= current_word.length) {
                wrong_letter = typed_word[i];
            } else if (i >= typed_word.length) {
                wrong_letter = current_word[i];
            }

            current_word = wrong_letter;
            shown_hint = "It was: "+ missed_word + " \n" + wrong_letter + ": " + MORSE_MAP[wrong_letter];
            playWord(convertAsciiWordToMorse(current_word), 0);



            typed_word = '';
        }
        
    } else if (key == 'Backspace'){
        typed_word = typed_word.slice(0, -1);
    } else if (key == 'Shift') {
        playWord(convertAsciiWordToMorse(current_word), 0);
    } else if (key.length === 1 && key.match(/[a-z]/i)) {
        typed_word += key.toLowerCase();
    }

    // change index with arrow keys
    if (keyCode === LEFT_ARROW) {
        index = Math.max(0, index - 1);
        console.log('Current index:', index);
    } else if (keyCode === RIGHT_ARROW) {
        index = Math.min(22, index + 1);
        console.log('Current index:', index);
    }
}

function draw() {
    background(0);
    fill(255);
    noStroke();
    textSize(50);
    textAlign(CENTER, CENTER);
    text(typed_word, width / 2, height / 2);
    textSize(24);
    text(shown_hint, width / 2, height / 2 - 100);

    textAlign(LEFT, TOP);
    
    if (index === 0) {
        text("New letters:", 100, 70);
        for (let i = 0; i < 4; i++) {
            let letter = letter_order[i];
            text(letter + ": " + MORSE_MAP[letter], 100, 100 + i * 30);
        }
    } else {
        text("New letter:", 100, 70);
        let letter = letter_order[index+3];
        text(letter + ": " + MORSE_MAP[letter], 100, 100);
    }

    strokeWeight(4);
    stroke(255);

    line(100, height - 100, width - 100, height - 100);

    stroke(255, 0, 0);
    line(100, height - 100, streak/30 * (width - 200) + 100, height - 100);

    noStroke();
    text("Progress to next level: " + streak + " / 30", 100, height - 130);

    text("level: " + (index+4) + " / 26", 100, height - 160);


    DOT_TIME = speed_slider.value();
    DASH_TIME = DOT_TIME * 3;
    SYMBOL_BREAK = DOT_TIME;
    LETTER_BREAK = DOT_TIME * 3 * in_between_letter_mult_slider.value();

    text("Speed: " + DOT_TIME + "ms", width - 200, 50);
    text("recomended speed: 100ms", width - 310, 80);

    text("In between letter multiplier: " + in_between_letter_mult_slider.value(), width - 340, 180);
    text("Recommended value: 1.7", width - 340, 210);

    textSize(16);
    text("Press space to submit word\nShift to listen again\nRight/Left arrows to change level", width - 300, 300);
}
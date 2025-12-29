function encrypt() {
    const text = document.getElementById("text").value.toUpperCase();
    const shift = parseInt(document.getElementById("shift").value);
    let result = "";

    for (let i = 0; i < text.length; i++) {
        let code = text.charCodeAt(i);

        if (code >= 65 && code <= 90) {
            result += String.fromCharCode(
                ((code - 65 + shift) % 26) + 65
            );
        } else {
            result += text[i];
        }
    }

    document.getElementById("result").value = result;
}

function decrypt() {
    const text = document.getElementById("text").value.toUpperCase();
    const shift = parseInt(document.getElementById("shift").value);
    let result = "";

    for (let i = 0; i < text.length; i++) {
        let code = text.charCodeAt(i);

        if (code >= 65 && code <= 90) {
            result += String.fromCharCode(
                ((code - 65 - shift + 26) % 26) + 65
            );
        } else {
            result += text[i];
        }
    }

    document.getElementById("result").value = result;
}

 async function translateService(
    sentence,
    targetLang
) {
    await new Promise(r=>setTimeout(r, 4000));

    return "Hello this is espanol";
}

module.exports = translateService;

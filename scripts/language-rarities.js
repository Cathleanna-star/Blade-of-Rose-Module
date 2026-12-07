
/*Blade of Rose Language Rarities*/

Hooks.once("ready", async () => {

    if (game.system.id !== "pf2e") return;
    if (!game.users.activeGM?.isSelf) return;

    /*List of languages will go here with their rarities */
    const languageRarities = {
        "tathulah": "secret"
    };

    const validRarities = [
        "common",
        "uncommon",
        "rare",
        "secret",
        "unavailable"
    ];

    try {

        const current = game.settings.get(
            "pf2e",
            "homebrew.languageRarities"
        );

        const settings = current.toObject();

        let changed = false;

        for (const [language, rarity] of Object.entries(languageRarities)) {

            if (!validRarities.includes(rarity)) continue;

            if (!(language in CONFIG.PF2E.languages)) {
                console.warn(
                    `Blade of Rose | Unknown language: ${language}`
                );
                continue;
            }

           
            for (const category of validRarities) {

                if (!settings[category]) continue;

                if (category !== rarity &&
                    settings[category].includes(language)) {

                    settings[category] = settings[category].filter(
                        entry => entry !== language
                    );

                    changed = true;
                }
            }

           
            settings[rarity] ??= [];

            if (!settings[rarity].includes(language)) {

                settings[rarity].push(language);
                changed = true;
            }
        }

        if (changed) {

            await game.settings.set(
                "pf2e",
                "homebrew.languageRarities",
                settings
            );

            console.log(
                "Blade of Rose | Language rarities updated."
            );
        }

    } catch (error) {

        console.error(
            "Blade of Rose | Failed to update language rarities.",
            error
        );
    }
});

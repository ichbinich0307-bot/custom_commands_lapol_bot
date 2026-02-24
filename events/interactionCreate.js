const { Events } = require("discord.js");

module.exports = {
    name: Events.InteractionCreate,

    async execute(interaction) {
        try {

            // Slash Commands
            if (interaction.isChatInputCommand()) {
                const command = interaction.client.commands.get(interaction.commandName);
                if (!command) return;

                await command.execute(interaction);
                return; // 🔥 EXTREM WICHTIG
            }

            // Buttons
            if (interaction.isButton()) {

                if (interaction.customId === "verify_button") {
                    const VERIFIED_ROLE_ID = "141234567890123456"; // 👈 echte Rollen-ID!

                    const member = interaction.member;

                    if (member.roles.cache.has(1463269612065132706)) {
                        return interaction.reply({
                            content: "✅ Du bist bereits verifiziert.",
                            flags: 64
                        });
                    }

                    await member.roles.add(1463269612065132706);

                    return interaction.reply({
                        content: "✅ Du wurdest erfolgreich verifiziert!",
                        flags: 64
                    });
                }

                return; // 🔥 verhindert doppeltes Antworten
            }

        } catch (error) {
            console.error("Interaction Fehler:", error);
            // ❌ KEIN interaction.reply HIER
        }
    }
};

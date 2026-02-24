const {
    SlashCommandBuilder,
    EmbedBuilder,
    MessageFlags
} = require("discord.js");

const ADMIN_ROLE_ID = "1438923793073438733"; // Admin-Rolle

module.exports = {
    data: new SlashCommandBuilder()
        .setName("clear")
        .setDescription("🧹 Löscht eine bestimmte Anzahl an Nachrichten")
        .addIntegerOption(option =>
            option
                .setName("anzahl")
                .setDescription("Wie viele Nachrichten sollen gelöscht werden? (1–100)")
                .setRequired(true)
                .setMinValue(1)
                .setMaxValue(100)
        ),

    async execute(interaction) {

        // ✅ Ephemeral deferen (hier sinnvoll!)
        await interaction.deferReply({ flags: MessageFlags.Ephemeral });

        // 🔒 Rollen-Check
        if (!interaction.member.roles.cache.has(ADMIN_ROLE_ID)) {
            return interaction.editReply({
                content: "❌ Du hast keine Berechtigung, diesen Command zu benutzen."
            });
        }

        const amount = interaction.options.getInteger("anzahl");

        try {
            const messages = await interaction.channel.bulkDelete(amount, true);

            const embed = new EmbedBuilder()
                .setColor(0x2ecc71)
                .setTitle("🧹 Nachrichten gelöscht")
                .setDescription(`✅ **${messages.size} Nachrichten** wurden erfolgreich gelöscht.`)
                .setFooter({
                    text: "Landespolizei Düsseldorf",
                    iconURL: interaction.client.user.displayAvatarURL()
                })
                .setTimestamp();

            await interaction.editReply({
                embeds: [embed]
            });

        } catch (err) {
            console.error(err);

            await interaction.editReply({
                content: "❌ Fehler beim Löschen der Nachrichten."
            });
        }
    }
};

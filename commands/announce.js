const { SlashCommandBuilder, EmbedBuilder, MessageFlags } = require("discord.js");
const isAdmin = require("../utils/adminhpvd");

module.exports = {
    data: new SlashCommandBuilder()
        .setName("announce")
        .setDescription("Erstellt eine Ankündigung")
        .addStringOption(option =>
            option
                .setName("text")
                .setDescription("Ankündigungstext")
                .setRequired(true)
        ),

    async execute(interaction) {

        // ✅ Öffentlich deferen
        await interaction.deferReply();

        // 🔒 Rechte prüfen
        if (!isAdmin(interaction.member)) {
            return interaction.editReply({
                content: "❌ Keine Rechte.",
                flags: MessageFlags.Ephemeral
            });
        }

        const text = interaction.options.getString("text");

        const embed = new EmbedBuilder()
            .setTitle("📢 Ankündigung")
            .setDescription(text)
            .setColor(0x3498db)
            .setFooter({ text: "Landespolizei Düsseldorf" })
            .setThumbnail(interaction.client.user.displayAvatarURL());

        // ✅ Öffentlich im Channel
        await interaction.editReply({
            embeds: [embed]
        });
    }
};

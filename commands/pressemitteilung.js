const { SlashCommandBuilder, EmbedBuilder, MessageFlags } = require("discord.js");
const isAdmin = require("../utils/adminpresse");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("pressemitteilung")
    .setDescription("Pressemitteilung")
    .addStringOption(option =>
      option.setName("text").setDescription("Text").setRequired(true)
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

    const embed = new EmbedBuilder()
      .setTitle("📰 Pressemitteilung")
      .setDescription(interaction.options.getString("text"))
      .setColor("Blue")
      .setFooter({ text: "Landespolizei Düsseldorf" });

    // ✅ Öffentlich senden
    await interaction.editReply({
      embeds: [embed]
    });
  },
};

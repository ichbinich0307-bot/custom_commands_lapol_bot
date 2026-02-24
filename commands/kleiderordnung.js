const { SlashCommandBuilder, EmbedBuilder, MessageFlags } = require("discord.js");
const isAdmin = require("../utils/adminhpvd");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("kleiderordnung")
    .setDescription("Kleiderordnung")
    .addStringOption(option =>
      option
        .setName("text")
        .setDescription("Text")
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

    const embed = new EmbedBuilder()
      .setTitle("👕 Kleiderordnung")
      .setDescription(interaction.options.getString("text"))
      .setColor(0x3498db)
      .setFooter({ text: "Landespolizei Düsseldorf" });

    // ✅ Öffentlich im Channel
    await interaction.editReply({
      embeds: [embed]
    });
  }
};

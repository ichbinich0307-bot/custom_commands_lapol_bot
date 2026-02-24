const { SlashCommandBuilder, EmbedBuilder, MessageFlags } = require("discord.js");
const isAdmin = require("../utils/adminleitung");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("dokumente")
    .setDescription("Dokumente")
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
      .setTitle("📂 Dokumente")
      .setDescription(interaction.options.getString("text"))
      .setColor("Blue")
      .setFooter({ text: "Landespolizei Düsseldorf" });

    // ✅ Öffentlich im Channel
    await interaction.editReply({
      embeds: [embed]
    });
  },
};

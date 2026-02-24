const { SlashCommandBuilder, EmbedBuilder, MessageFlags } = require("discord.js");
const isAdmin = require("../utils/adminza3");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("ausbildungsankuendigung")
    .setDescription("Ausbildungsankündigung")
    .addStringOption(option =>
      option.setName("text").setDescription("Text").setRequired(true)
    ),

  async execute(interaction) {
    // ⛔ NICHT ephemeral deferen
    await interaction.deferReply();

    if (!isAdmin(interaction.member)) {
      return interaction.editReply({
        content: "❌ Keine Rechte.",
        flags: MessageFlags.Ephemeral
      });
    }

    const embed = new EmbedBuilder()
      .setTitle("📢 Ausbildungsankündigung")
      .setDescription(interaction.options.getString("text"))
      .setColor("Blue")
      .setFooter({ text: "Landespolizei Düsseldorf" });

    // ✅ Öffentlich im Channel
    await interaction.editReply({
      embeds: [embed]
    });
  },
};

const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");
const isAdmin = require("../utils/adminhpvd");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("protokoll")
    .setDescription("Besprechungsprotokoll erstellen")
    .addStringOption(o => o.setName("inhalt").setDescription("Protokoll").setRequired(true)),

  async execute(interaction) {
    const embed = new EmbedBuilder()
      .setTitle("📄 Besprechungsprotokoll")
      .setDescription(interaction.options.getString("inhalt"))
      .setFooter({ text: "Landespolizei Düsseldorf" });

    await interaction.reply({ embeds: [embed] });
  }
};

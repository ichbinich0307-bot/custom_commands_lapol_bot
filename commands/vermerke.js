const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");
const isAdmin = require("../utils/adminza2");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("vermerke")
    .setDescription("Interner Vermerk zu einem Mitarbeiter")
    .addUserOption(o => o.setName("user").setDescription("Mitarbeiter").setRequired(true))
    .addStringOption(o => o.setName("text").setDescription("Vermerk").setRequired(true)),

  async execute(interaction) {
    if (!isAdmin(interaction.member))
      return interaction.reply({ content: "❌ Keine Rechte.", ephemeral: true });

    const embed = new EmbedBuilder()
      .setTitle("📝 Interner Vermerk")
      .setDescription(interaction.options.getString("text"))
      .addFields({ name: "Mitarbeiter", value: `${interaction.options.getUser("user")}` })
      .setFooter({ text: "Landespolizei Düsseldorf" });

    await interaction.reply({ embeds: [embed] });
  }
};

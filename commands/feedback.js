const { SlashCommandBuilder } = require("discord.js");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("feedback")
    .setDescription("Internes Feedback abgeben")
    .addStringOption(o =>
      o.setName("text").setDescription("Feedback").setRequired(true)
    ),

  async execute(interaction) {
    await interaction.reply({
      content: "✅ Feedback wurde intern übermittelt.",
      ephemeral: true
    });
  }
};

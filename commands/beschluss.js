const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");
const isAdmin = require("../utils/adminhpvd");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("beschluss")
    .setDescription("Internen Beschluss dokumentieren")
    .addStringOption(o => o.setName("text").setDescription("Beschluss").setRequired(true)),

  async execute(interaction) {
    const embed = new EmbedBuilder()
      .setTitle("📌 Interner Beschluss")
      .setDescription(interaction.options.getString("text"))
      .setFooter({ text: "Landespolizei Düsseldorf" });

    await interaction.reply({ embeds: [embed] });
  }
};

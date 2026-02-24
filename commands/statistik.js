const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("statistik")
    .setDescription("Organisationsübersicht"),

  async execute(interaction) {
    const embed = new EmbedBuilder()
      .setTitle("📊 Organisations-Statistik")
      .addFields(
        { name: "👥 Mitglieder", value: `${interaction.guild.memberCount}`, inline: true },
        { name: "🎫 Tickets", value: "Manuell / Ticket-System", inline: true }
      )
      .setFooter({ text: "Landespolizei Düsseldorf" });

    await interaction.reply({ embeds: [embed], ephemeral: true });
  }
};

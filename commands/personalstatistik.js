const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");
const isAdmin = require("../utils/admin");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("personalstatistik")
    .setDescription("Zeigt eine interne Personalübersicht"),

  async execute(interaction) {
    if (!isAdmin(interaction.member))
      return interaction.reply({ content: "❌ Keine Berechtigung.", ephemeral: true });

    const guild = interaction.guild;

    const total = guild.memberCount;
    const online = guild.members.cache.filter(m => m.presence?.status === "online").size;

    const embed = new EmbedBuilder()
      .setTitle("📊 Personalstatistik")
      .addFields(
        { name: "👥 Gesamtmitglieder", value: `${total}`, inline: true },
        { name: "🟢 Online", value: `${online}`, inline: true }
      )
      .setFooter({ text: "Landespolizei Düsseldorf" });

    await interaction.reply({ embeds: [embed], ephemeral: true });
  }
};

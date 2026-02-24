const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");
const isAdmin = require("../utils/adminza2");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("zugriffsprüfung")
    .setDescription("Zeigt alle Zugriffsberechtigungen dieses Channels"),

  async execute(interaction) {
    if (!isAdmin(interaction.member))
      return interaction.reply({ content: "❌ Keine Berechtigung.", ephemeral: true });

    const perms = interaction.channel.permissionOverwrites.cache
      .map(p => `• <@&${p.id}>`)
      .join("\n") || "Keine speziellen Berechtigungen";

    const embed = new EmbedBuilder()
      .setTitle("🔐 Zugriffsprüfung")
      .setDescription(perms)
      .setFooter({ text: "Interne Sicherheitsübersicht" });

    await interaction.reply({ embeds: [embed], ephemeral: true });
  }
};

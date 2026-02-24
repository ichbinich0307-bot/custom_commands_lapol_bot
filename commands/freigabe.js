const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");
const isAdmin = require("../utils/admin");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("freigabe")
    .setDescription("Temporäre Channel-Freigabe")
    .addUserOption(o =>
      o.setName("user").setDescription("User").setRequired(true)
    )
    .addIntegerOption(o =>
      o.setName("minuten").setDescription("Dauer").setRequired(true)
    ),

  async execute(interaction) {
    if (!isAdmin(interaction.member))
      return interaction.reply({ content: "❌ Keine Berechtigung.", ephemeral: true });

    const user = interaction.options.getUser("user");
    const min = interaction.options.getInteger("minuten");

    await interaction.channel.permissionOverwrites.edit(user.id, {
      ViewChannel: true,
      SendMessages: true
    });

    setTimeout(() => {
      interaction.channel.permissionOverwrites.delete(user.id).catch(() => {});
    }, min * 60 * 1000);

    const embed = new EmbedBuilder()
      .setTitle("✅ Freigabe erteilt")
      .setDescription(`${user} für ${min} Minuten`)
      .setFooter({ text: "Zugriffsverwaltung" });

    await interaction.reply({ embeds: [embed] });
  }
};

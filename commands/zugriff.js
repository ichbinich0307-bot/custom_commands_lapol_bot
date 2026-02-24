const { SlashCommandBuilder, PermissionFlagsBits } = require("discord.js");
const isAdmin = require("../utils/admin");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("zugriff")
    .setDescription("Channel-Zugriff vergeben oder entziehen")
    .addUserOption(o => o.setName("user").setDescription("User").setRequired(true))
    .addBooleanOption(o => o.setName("erlauben").setDescription("Zugriff erlauben?").setRequired(true)),

  async execute(interaction) {
    if (!isAdmin(interaction.member))
      return interaction.reply({ content: "❌ Keine Rechte.", ephemeral: true });

    const user = interaction.options.getUser("user");
    const allow = interaction.options.getBoolean("erlauben");

    await interaction.channel.permissionOverwrites.edit(user.id, {
      ViewChannel: allow,
      SendMessages: allow
    });

    await interaction.reply({ content: `✅ Zugriff ${allow ? "erteilt" : "entzogen"}.`, ephemeral: true });
  }
};

const { SlashCommandBuilder } = require("discord.js");
const isAdmin = require("../utils/adminhpvd");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("rollencheck")
    .setDescription("Prüft Rollen eines Mitarbeiters")
    .addUserOption(o => o.setName("user").setDescription("Mitarbeiter").setRequired(true)),

  async execute(interaction) {
    if (!isAdmin(interaction.member))
      return interaction.reply({ content: "❌ Keine Rechte.", ephemeral: true });

    const member = await interaction.guild.members.fetch(
      interaction.options.getUser("user").id
    );

    const roles = member.roles.cache.map(r => r.name).join(", ");

    await interaction.reply({
      content: `👮 Rollen von **${member.user.tag}**:\n${roles}`,
      ephemeral: true
    });
  }
};

const { SlashCommandBuilder } = require("discord.js");
const isAdmin = require("../utils/admin");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("tickets")
    .setDescription("Übersicht offener Tickets"),

  async execute(interaction) {
    await interaction.reply({
      content: "🎫 Ticket-Übersicht ist systemabhängig.",
      ephemeral: true
    });
  }
};

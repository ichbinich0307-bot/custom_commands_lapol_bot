const { SlashCommandBuilder, MessageFlags } = require("discord.js");
const isAdmin = require("../utils/adminza2");
const fs = require("fs");
const path = require("path");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("reload")
    .setDescription("Lädt Commands neu"),

  async execute(interaction) {

    // 🔐 Interaction absichern
    await interaction.deferReply({ flags: MessageFlags.Ephemeral });

    // 🔒 Rechte prüfen
    if (!isAdmin(interaction.member)) {
      return interaction.editReply("❌ Keine Rechte.");
    }

    const commandsPath = path.join(__dirname);
    const commandFiles = fs.readdirSync(commandsPath)
      .filter(file => file.endsWith(".js"));

    for (const file of commandFiles) {
      const filePath = path.join(commandsPath, file);

      delete require.cache[require.resolve(filePath)];

      const command = require(filePath);
      interaction.client.commands.set(command.data.name, command);
    }

    await interaction.editReply("🔄 Commands wurden erfolgreich neu geladen.");
  }
};

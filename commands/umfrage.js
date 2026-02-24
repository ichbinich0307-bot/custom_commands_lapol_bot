const { SlashCommandBuilder, EmbedBuilder, MessageFlags } = require("discord.js");
const isAdmin = require("../utils/adminhpvd");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("umfrage")
    .setDescription("Erstellt eine Umfrage")
    .addStringOption(o =>
      o.setName("frage")
        .setDescription("Frage (Zeilen mit Shift+Enter)")
        .setRequired(true)
    ),

  async execute(interaction) {

    // ✅ Öffentlich deferen
    await interaction.deferReply();

    // 🔒 Rechte prüfen
    if (!isAdmin(interaction.member)) {
      return interaction.editReply({
        content: "❌ Keine Rechte.",
        flags: MessageFlags.Ephemeral
      });
    }

    const frage = interaction.options.getString("frage");

    const embed = new EmbedBuilder()
      .setTitle("📊 Umfrage")
      .setDescription(frage)
      .setColor("Purple")
      .setFooter({ text: "Landespolizei Düsseldorf" })
      .setThumbnail(interaction.client.user.displayAvatarURL());

    // ✅ Nachricht holen für Reactions
    const msg = await interaction.editReply({
      embeds: [embed],
      fetchReply: true
    });

    // ✅ Reaktionen hinzufügen
    await msg.react("✅");
    await msg.react("❌");
  }
};

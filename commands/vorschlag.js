const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");

const ZIEL_CHANNEL_ID = "1438924335917043894";

module.exports = {
  data: new SlashCommandBuilder()
    .setName("vorschlag")
    .setDescription("Interner Verbesserungsvorschlag")
    .addStringOption(o =>
      o.setName("text").setDescription("Vorschlag").setRequired(true)
    )
    .addBooleanOption(o =>
      o.setName("anonym").setDescription("Anonym senden")
    ),

  async execute(interaction) {
    const text = interaction.options.getString("text");
    const anonym = interaction.options.getBoolean("anonym");
    const channel = interaction.guild.channels.cache.get(ZIEL_CHANNEL_ID);

    const embed = new EmbedBuilder()
      .setTitle("💡 Neuer Vorschlag")
      .setDescription(text)
      .addFields({
        name: "Absender",
        value: anonym ? "Anonym" : interaction.user.tag
      })
      .setFooter({ text: "Interne Qualitätssicherung" });

    await channel.send({ embeds: [embed] });
    await interaction.reply({ content: "✅ Vorschlag eingereicht.", ephemeral: true });
  }
};

const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");

const command = new SlashCommandBuilder()
  .setName("mitglieder")
  .setDescription("Zeigt Mitglieder mehrerer Rollen an (auto-aktualisiert)");

for (let i = 1; i <= 25; i++) {
  command.addRoleOption(option =>
    option
      .setName(`rolle${i}`)
      .setDescription(`Rolle ${i}`)
      .setRequired(i === 1)
  );
}

module.exports = {
  data: command,

  async execute(interaction) {

    // ✅ EINMALIGES, SICHERES FETCH (kein Loop, kein Spam)
    if (interaction.guild.members.cache.size < interaction.guild.memberCount) {
      await interaction.guild.members.fetch({ withPresences: false });
    }

    const bot = interaction.client.user;
    const botName = bot.username;
    const botAvatar = bot.displayAvatarURL({ dynamic: true });

    const roles = [];
    for (let i = 1; i <= 25; i++) {
      const role = interaction.options.getRole(`rolle${i}`);
      if (role && !roles.includes(role)) roles.push(role);
    }

    const buildEmbed = () => {
      const embed = new EmbedBuilder()
        .setAuthor({ name: botName, iconURL: botAvatar })
        .setTitle("👮 Landespolizei NRW – Mitgliederübersicht")
        .setDescription("Polizeipräsidium Düsseldorf")
        .setColor(0x1f3c88)
        .setFooter({ text: botName, iconURL: botAvatar })
        .setTimestamp();

for (const role of roles) {
  const members = role.members
    .map(m => m) // noch nicht in String umwandeln
    .sort((a, b) => {
      // Wir nehmen den Nickname, wenn vorhanden, sonst Username
      const nameA = a.nickname || a.user.username;
      const nameB = b.nickname || b.user.username;

      // Zahl am Anfang extrahieren (z.B. [04])
      const numA = parseInt(nameA.match(/\[(\d+)\]/)?.[1] || "0", 10);
      const numB = parseInt(nameB.match(/\[(\d+)\]/)?.[1] || "0", 10);

      return numA - numB; // von niedrig nach hoch
    })
    .map(m => `• ${m}`); // jetzt Mentions bauen

  embed.addFields({
    name: `🔹 ${role.name} — ${members.length}`,
    value: members.length
      ? members.join("\n").slice(0, 1024)
      : "— *Keine Mitglieder*",
    inline: false
  });
}

      return embed;
    };

    const message = await interaction.reply({
      embeds: [buildEmbed()],
      fetchReply: true
    });

    const interval = setInterval(async () => {
      try {
        await message.edit({ embeds: [buildEmbed()] });
      } catch {
        clearInterval(interval);
      }
    }, 60_000);
  }
};

const {
  SlashCommandBuilder,
  EmbedBuilder,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
  ModalBuilder,
  TextInputBuilder,
  TextInputStyle,
} = require('discord.js');

const ROLES_PER_PAGE = 25;
const AUTO_REFRESH_MS = 60 * 60 * 1000; // 60 Minuten
const ALLOWED_ROLE_IDS = ['1438923789319667868', '1438923790594605228'];

module.exports = {
  data: new SlashCommandBuilder()
    .setName('mitarbeiterliste')
    .setDescription('Mitarbeiterliste mit Auto-Refresh')
    .addStringOption(option =>
      option.setName('titel')
        .setDescription('Überschrift der Liste')
        .setRequired(false)
    ),

  async execute(interaction) {
    const guild = interaction.guild;
    const memberRoles = interaction.member.roles.cache;
    const allowed = ALLOWED_ROLE_IDS.some(id => memberRoles.has(id));
    const titel = interaction.options.getString('titel') ?? '👮 Mitarbeiterübersicht';

    // Defer Reply korrekt setzen
    await interaction.deferReply({ ephemeral: !allowed });

    // 🔥 Alle Mitglieder fetchen, damit wir alle Rollen-Mitglieder sehen
    await guild.members.fetch();

    let searchTerm = '';
    let page = 0;
    let selectedRoleIds = [];

    const getAllRoles = () =>
      guild.roles.cache
        .filter(r => !r.managed && r.id !== guild.id)
        .filter(r => r.name.toLowerCase().includes(searchTerm.toLowerCase()))
        .sort((a, b) => b.position - a.position)
        .map(r => r);

    const getMaxPage = roles => Math.max(0, Math.ceil(roles.length / ROLES_PER_PAGE) - 1);

const buildEmbed = async () => {
  const embed = new EmbedBuilder()
    .setTitle(titel)
    .setColor(0x1f8b4c)
    .setTimestamp();

  for (const roleId of selectedRoleIds) {
    const role = guild.roles.cache.get(roleId);
    if (!role) continue;

    const members = [...role.members.values()];
    let value = '_Keine Mitglieder_';

    if (members.length > 0) {
      // Sortieren nach Dienstnummer: Zahl in eckigen Klammern [NN]
      members.sort((a, b) => {
  // Wir nehmen displayName, nicht user.username
  const numA = parseInt(a.displayName.match(/\[(\d+)]/)?.[1] ?? '9999', 10);
  const numB = parseInt(b.displayName.match(/\[(\d+)]/)?.[1] ?? '9999', 10);
  return numA - numB;
});


      value = members.map(m => `• <@${m.id}>`).join('\n');
      if (value.length > 1024) value = value.slice(0, 1021) + '…';
    }

    embed.addFields({ name: `🔹 ${role.name}`, value });
  }

  if (!embed.data.fields?.length) embed.setDescription('_Noch keine Rollen ausgewählt._');
  return embed;
};


    // Nicht berechtigte User sehen nur das Embed
    if (!allowed) {
      const embed = await buildEmbed();
      return interaction.editReply({ embeds: [embed] });
    }

    // Berechtigte User: direkt Embed senden + Buttons/Select verschwinden nach erstem Absenden
    const roles = getAllRoles();
    selectedRoleIds = roles.slice(0, ROLES_PER_PAGE).map(r => r.id); // Standard: erste Seite auswählen
    const embed = await buildEmbed();

    await interaction.editReply({ embeds: [embed], components: [] });

    // Auto-Refresh alle 60 Minuten
    const refreshInterval = setInterval(async () => {
      if (!selectedRoleIds.length) return;
      const embed = await buildEmbed();
      interaction.editReply({ embeds: [embed] }).catch(() => { });
    }, AUTO_REFRESH_MS);

    // Collector zum Beenden des Interaktions-Zeitraums
    const message = await interaction.fetchReply();
    const collector = message.createMessageComponentCollector({ time: 60 * 60 * 1000 });
    collector.on('end', () => {
      clearInterval(refreshInterval);
    });
  },
};

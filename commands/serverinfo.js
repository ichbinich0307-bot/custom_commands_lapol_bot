const { SlashCommandBuilder, EmbedBuilder, ChannelType } = require("discord.js");
const isAdmin = require("../utils/admin");

module.exports = {
    data: new SlashCommandBuilder()
        .setName("serverinfo")
        .setDescription("📊 Zeigt eine Übersicht über Rollen & Channels"),

    async execute(interaction) {
        if (!isAdmin(interaction.member)) {
            return interaction.reply({ content: "❌ Keine Rechte.", ephemeral: true });
        }

        const guild = interaction.guild;

        const rollen = guild.roles.cache.size;
        const mitglieder = guild.memberCount;
        const bots = guild.members.cache.filter(m => m.user.bot).size;

        const textChannels = guild.channels.cache.filter(c => c.type === ChannelType.GuildText).size;
        const voiceChannels = guild.channels.cache.filter(c => c.type === ChannelType.GuildVoice).size;
        const kategorien = guild.channels.cache.filter(c => c.type === ChannelType.GuildCategory).size;

        const embed = new EmbedBuilder()
            .setTitle("📊 Server-Übersicht")
            .setColor("Green")
            .addFields(
                { name: "👥 Mitglieder", value: `${mitglieder}`, inline: true },
                { name: "🤖 Bots", value: `${bots}`, inline: true },
                { name: "🎭 Rollen", value: `${rollen}`, inline: true },

                { name: "💬 Text-Channels", value: `${textChannels}`, inline: true },
                { name: "🔊 Voice-Channels", value: `${voiceChannels}`, inline: true },
                { name: "📁 Kategorien", value: `${kategorien}`, inline: true }
            )
            .setFooter({ text: "Landespolizei Düsseldorf" })
            .setTimestamp();

        await interaction.reply({ embeds: [embed], ephemeral: true });
    }
};

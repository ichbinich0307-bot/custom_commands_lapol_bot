const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");

const ALLOWED_ROLE_ID = "1438923793073438733";
const EXEMPT_ROLE_ID = "1438923979577495695";

module.exports = {
    data: new SlashCommandBuilder()
        .setName("rollen_entfernen")
        .setDescription("Entfernt alle Rollen von einem Benutzer (außer bestimmte Ausnahmen)")
        .addUserOption(option =>
            option.setName("user")
                .setDescription("Die Person, deren Rollen entfernt werden sollen")
                .setRequired(true)
        ),

    async execute(interaction) {
        await interaction.deferReply({ ephemeral: true }).catch(() => null);

        // 🔒 Rollen-Check
        if (!interaction.member.roles.cache.has(ALLOWED_ROLE_ID)) {
            return interaction.followUp({
                content: "❌ Du hast keine Berechtigung, diesen Befehl zu nutzen.",
                ephemeral: true
            });
        }

        const user = interaction.options.getUser("user");
        if (!user) {
            return interaction.followUp({ content: "❌ Ungültiger Benutzer.", ephemeral: true });
        }

        const guild = interaction.guild;
        if (!guild) {
            return interaction.followUp({ content: "❌ Dieser Befehl funktioniert nur auf einem Server.", ephemeral: true });
        }

        let member;
        try {
            member = await guild.members.fetch(user.id);
        } catch {
            return interaction.followUp({ content: "❌ Benutzer nicht gefunden.", ephemeral: true });
        }

        // Rollen entfernen (außer @everyone + geschützte Rolle)
        const rolesToRemove = member.roles.cache.filter(role =>
            role.id !== guild.roles.everyone.id &&
            role.id !== EXEMPT_ROLE_ID
        );

        if (rolesToRemove.size === 0) {
            return interaction.followUp({
                content: "ℹ️ Dieser Benutzer hat keine Rollen zum Entfernen.",
                ephemeral: true
            });
        }

        try {
            await member.roles.remove(rolesToRemove);
        } catch (err) {
            console.error(err);
            return interaction.followUp({
                content: "❌ Fehler beim Entfernen der Rollen.",
                ephemeral: true
            });
        }

        const embed = new EmbedBuilder()
            .setTitle("🗑️ Rollen entfernt")
            .setDescription(
                `Alle Rollen von **${user.tag}** wurden entfernt.\n` +
                `Die Rolle <@&${EXEMPT_ROLE_ID}> wurde **nicht** entfernt.`
            )
            .setColor("Red")
            .setTimestamp();

        return interaction.followUp({ embeds: [embed], ephemeral: true });
    }
};

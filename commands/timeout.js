const {
    SlashCommandBuilder,
    EmbedBuilder,
    PermissionsBitField
} = require("discord.js");

const isAdmin = require("../utils/adminhpvd");

module.exports = {
    data: new SlashCommandBuilder()
        .setName("timeout")
        .setDescription("⏳ Timeout für einen User")
        .addUserOption(o =>
            o.setName("user")
                .setDescription("User")
                .setRequired(true)
        )
        .addIntegerOption(o =>
            o.setName("minuten")
                .setDescription("Dauer in Minuten")
                .setMinValue(1)
                .setMaxValue(40320) // 28 Tage
                .setRequired(true)
        )
        .addStringOption(o =>
            o.setName("grund")
                .setDescription("Grund für den Timeout")
        ),

    async execute(interaction) {
        // 🔒 Admin-Check
        if (!isAdmin(interaction.member)) {
            return interaction.reply({
                content: "❌ Keine Berechtigung.",
                ephemeral: true
            });
        }

        const user = interaction.options.getUser("user");
        const minutes = interaction.options.getInteger("minuten");
        const reason = interaction.options.getString("grund") || "Kein Grund angegeben";

        // 👤 Member laden
        let member;
        try {
            member = await interaction.guild.members.fetch(user.id);
        } catch {
            return interaction.reply({
                content: "❌ User nicht gefunden.",
                ephemeral: true
            });
        }

        // ❌ Selbst / Bot schützen
        if (member.id === interaction.user.id) {
            return interaction.reply({
                content: "❌ Du kannst dich nicht selbst timeouten.",
                ephemeral: true
            });
        }

        if (member.user.bot) {
            return interaction.reply({
                content: "❌ Bots können nicht getimeoutet werden.",
                ephemeral: true
            });
        }

        // ⏳ Timeout setzen
        await member.timeout(minutes * 60 * 1000, reason);

        const embed = new EmbedBuilder()
            .setColor("Orange")
            .setTitle("⏳ Timeout verhängt")
            .setDescription(`${user} wurde temporär stummgeschaltet.`)
            .addFields(
                { name: "⏱ Dauer", value: `${minutes} Minuten`, inline: true },
                { name: "📄 Grund", value: reason, inline: true },
                { name: "👮 Moderator", value: `${interaction.user}`, inline: true }
            )
            .setFooter({ text: "Landespolizei Düsseldorf" })
            .setThumbnail(interaction.client.user.displayAvatarURL())
            .setTimestamp();

        await interaction.reply({
            embeds: [embed]
        });
    }
};

const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");
const isAdmin = require("../utils/adminhpvd");

module.exports = {
    data: new SlashCommandBuilder()
        .setName("warn")
        .setDescription("Einen Bürger verwarnen")
        .addUserOption(o =>
            o.setName("user")
             .setDescription("User")
             .setRequired(true)
        )
        .addStringOption(o =>
            o.setName("grund")
             .setDescription("Grund")
             .setRequired(true)
        ),

    async execute(interaction) {
        if (!isAdmin(interaction.member))
            return interaction.reply({ content: "❌ Keine Rechte.", ephemeral: true });

        const user = interaction.options.getUser("Bürger");
        const reason = interaction.options.getString("grund");

        const embed = new EmbedBuilder()
            .setTitle("⚠️ Verwarnung")
            .setDescription(`${user} wurde verwarnt`)
            .addFields({ name: "Grund", value: reason })
            .setColor("Red")
            .setFooter({ text: "Landespolizei Düsseldorf" })
            .setThumbnail(interaction.client.user.displayAvatarURL());

        await interaction.reply({ embeds: [embed] });

        // optionale DM
        try {
            await user.send(`⚠️ Du wurdest verwarnt:\n${reason}`);
        } catch {}
    }
};

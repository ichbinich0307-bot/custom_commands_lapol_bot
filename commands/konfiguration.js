const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");
const isAdmin = require("../utils/admin");

// 🔧 Zentrale Konfig (kannst du jederzeit erweitern)
const CONFIG = {
    supportRollen: [
        "1438923843174666401"
    ],
    abteilungen: [
        { name: "Streife", id: "1438923906584154224" },
        { name: "Verwaltung", id: "1438923908504883342" },
        { name: "Ausbildung", id: "1438923896597385346" },
        { name: "Kriminaldienst", id: "1438923904537329845" },
        { name: "Leitung", id: "1438923905594294322" }
    ],
    zusatzRollen: {
        "1438923905594294322": "1458861261042483285",
        "1438923896597385346": "1438923911269056615"
    }
};

module.exports = {
    data: new SlashCommandBuilder()
        .setName("konfiguration")
        .setDescription("📑 Zeigt die aktuelle Server-Konfiguration"),

    async execute(interaction) {
        if (!isAdmin(interaction.member)) {
            return interaction.reply({ content: "❌ Keine Rechte.", ephemeral: true });
        }

        const embed = new EmbedBuilder()
            .setTitle("⚙️ Server-Konfiguration")
            .setColor("Blue")
            .setDescription("Übersicht der aktuell hinterlegten Konfigurationen")
            .addFields(
                {
                    name: "🏢 Abteilungen",
                    value: CONFIG.abteilungen
                        .map(a => `• **${a.name}** → \`${a.id}\``)
                        .join("\n"),
                    inline: false
                },
                {
                    name: "➕ Zusatzrollen",
                    value: Object.entries(CONFIG.zusatzRollen)
                        .map(([main, extra]) => `• \`${main}\` → \`${extra}\``)
                        .join("\n"),
                    inline: false
                },
                {
                    name: "🎧 Support-Rollen",
                    value: CONFIG.supportRollen.map(id => `• \`${id}\``).join("\n"),
                    inline: false
                }
            )
            .setFooter({ text: "Landespolizei Düsseldorf" })
            .setTimestamp();

        await interaction.reply({ embeds: [embed], ephemeral: true });
    }
};

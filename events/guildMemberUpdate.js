const { AuditLogEvent } = require("discord.js");

const OWNER_ID = "1314656584382677036";
const PROTECTED_ROLES = [
    "1469116580368744488",
    "1469116670932156446",
    "1469116004876681288",
    "1468266856912523274",
    "1438923789319667868",
    "1438923790594605228",
    "1468266785412354241",
    "1438923791496515695",
    "1462465010654511199",
    "1460717579814305976",
    "1461401146869678122",
    "1461457547285233717"
];

module.exports = {
    name: "guildMemberUpdate",
    async execute(oldMember, newMember, client) {
        // neu hinzugefügte Rolle finden
        const addedRole = newMember.roles.cache.find(
            role => !oldMember.roles.cache.has(role.id)
        );

        if (!addedRole) return;
        if (!PROTECTED_ROLES.includes(addedRole.id)) return;

        try {
            const logs = await newMember.guild.fetchAuditLogs({
                type: AuditLogEvent.MemberRoleUpdate,
                limit: 1
            });

            const entry = logs.entries.first();
            if (!entry) return;

            const executor = entry.executor;
            if (!executor) return;

            // Wenn DU die Rolle vergeben hast → alles okay
            if (executor.id === OWNER_ID) return;

            /* ❌ Unerlaubt */
            // Rolle entfernen
            await newMember.roles.remove(addedRole.id, "Unerlaubte Rollenvergabe");

            // Timeout setzen (z. B. 1 Stunde)
            await newMember.timeout(
                60 * 60 * 1000,
                "Unerlaubte Vergabe einer geschützten Rolle"
            );

            // DM an dich
            const owner = await client.users.fetch(OWNER_ID);
            await owner.send(
                `🚨 **Unerlaubte Rollenvergabe**
👤 Täter: ${executor.tag} (${executor.id})
🎯 Ziel: ${newMember.user.tag}
🛡️ Rolle: ${addedRole.name}

⏳ User wurde in Timeout gesetzt.`
            );

        } catch (err) {
            console.error("[Role-Guard Fehler]", err);
        }
    }
};

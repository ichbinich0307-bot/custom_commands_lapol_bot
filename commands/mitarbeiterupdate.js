const { SlashCommandBuilder, EmbedBuilder, MessageFlags } = require("discord.js");
const isAdmin = require("../utils/adminza2");

/* =======================
   HILFSFUNKTIONEN
======================= */

function getHighestRole(member, roleIds) {
  for (const roleId of roleIds) {
    if (member.roles.cache.has(roleId)) {
      return `<@&${roleId}>`;
    }
  }
  return null;
}

function getRoleFromSingleRow(member, rows) {
  for (const row of rows) {              // oben → unten
    for (const roleId of row) {           // links → rechts
      if (member.roles.cache.has(roleId)) {
        return `<@&${roleId}>`;           // sofort abbrechen
      }
    }
  }
  return null;
}

function getRoleWithFallback(member, groups) {
  for (const group of groups) {
    for (const roleId of group) {
      if (member.roles.cache.has(roleId)) {
        return `<@&${roleId}>`;
      }
    }
  }
  return null;
}

/* =======================
   ROLLEN
======================= */

// 🔴 Gruppe 1 – höchste Rolle (nur eine, nach dem |)
const gruppe1 = [
  "1438923794894028941",
  "1438923795980091494",
  "1438923797314146315",
  "1438923798584758279",
  "1455690602376204412",
  "1438923799637528729",
  "1438923806134505615",
  "1438923808189714443",
  "1438923809867563232",
  "1447142788541059206",
  "1438923816775585802",
  "1438923818797105313",
  "1438923821116559400",
  "1438923823385808967",
  "1438923825214394522",
  "1438923833976422450",
  "1438923953430204517",
  "1438923801185489101",
  "1438923807015571546",
  "1438923808730779853",
  "1438923810719137955",
  "1438923812509978684",
  "1438923815731335271",
  "1438923817605927134",
  "1438923819946606715",
  "1438923822500810902",
  "1438923824178528308",
  "1438923833020121190"
];

// 🔵 Block B – NUR EINE Rolle aus EINER Reihe
const blockB = [
  ["1438923868784951407", "1438923870110482684", "1438923904537329845"],
  ["1438923878326993099", "1438923879241351350", "1438923905594294322"],
  ["1438923880205910066", "1438923881439297696", "1438923896597385346"],
  ["1439647489077809294", "1440070130682953872", "1438923906584154224"]
];

// 🟡 Block C – max. eine Rolle, mit Fallbacks
const blockC = [
  ["1438923917690540082"],
  ["1445019851113365565"],
  ["1445022556079001642"],
  ["1438923855958901018"],
  ["1438923860421513297"],
  ["1438923861482541327"],
  ["1438923858844323850", "1438923918684590140"],
  ["1438923883762815077", "1438923917690540082"],
  ["1438923859746357410", "1438923908504883342"]
];

// 🏛️ immer unten
const PRAESIDIUM = "<@&1438923852578164949>";

/* =======================
   COMMAND
======================= */

module.exports = {
  data: new SlashCommandBuilder()
    .setName("mitarbeiterupdate")
    .setDescription("Offizielle Mitarbeiter-Mitteilung")

    // REQUIRED
    .addStringOption(option =>
      option.setName("typ")
        .setDescription("Art des Updates")
        .setRequired(true)
        .addChoices(
          { name: "⬆️ Beförderung", value: "beförderung" },
          { name: "⬇️ Degradierung", value: "degradierung" },
          { name: "⛔ Suspendierung", value: "suspendierung" },
          { name: "✅ Probezeit bestanden", value: "probezeit" },
          { name: "🔄 Abteilungsänderung", value: "abteilung" },
          { name: "🛑 Entlassung", value: "entlassung" }, 
          { name: "👔 Abteilungsleitung", value: "abteilungsleitung" },
          { name: "🏛️ Versetzung ins LKA", value: "landeskriminalamt" }
        )
    )
    .addUserOption(option =>
      option.setName("person")
        .setDescription("Betroffener Mitarbeiter")
        .setRequired(true)
    )
    .addRoleOption(option =>
      option.setName("neue_rolle")
        .setDescription("Neue Rolle / Status")
        .setRequired(true)
    )
    .addStringOption(option =>
      option.setName("begruendung")
        .setDescription("Begründung")
        .setRequired(true)
    )

    // OPTIONAL
    .addRoleOption(option =>
      option.setName("alte_rolle")
        .setDescription("Alte Rolle (nur bei Beförderung/Degradierung)")
        .setRequired(false)
    ),

  async execute(interaction) {
    await interaction.deferReply();

    if (!isAdmin(interaction.member)) {
      return interaction.editReply({
        content: "❌ Keine Rechte.",
        flags: MessageFlags.Ephemeral
      });
    }

    const typ = interaction.options.getString("typ");
    const person = interaction.options.getUser("person");
    const neu = interaction.options.getRole("neue_rolle");
    const alt = interaction.options.getRole("alte_rolle");
    const begruendung = interaction.options.getString("begruendung");

// =======================
// ROLLEN AUTOMATISCH ÄNDERN
// =======================

try {
  const member = await interaction.guild.members.fetch(person.id);

  if (alt && member.roles.cache.has(alt.id)) {
    await member.roles.remove(alt);
  }

  if (neu && !member.roles.cache.has(neu.id)) {
    await member.roles.add(neu);
  }

} catch (err) {
  console.error("Fehler beim Rollen-Update:", err);
}


    /* =======================
       SIGNATUR
    ======================= */

    let signatur = "";

    const rolle1 = getHighestRole(interaction.member, gruppe1);
    signatur += `${interaction.user} | ${rolle1 ?? "—"}\n`;

    const rolleB = getRoleFromSingleRow(interaction.member, blockB);
    if (rolleB) signatur += `${rolleB}\n`;

    const rolleC = getRoleWithFallback(interaction.member, blockC);
    if (rolleC) signatur += `${rolleC}\n`;

    signatur += PRAESIDIUM;

    /* =======================
       ROLLENTEXT
    ======================= */

    let rollenText = "";
    if ((typ === "beförderung" || typ === "degradierung") && alt) {
      rollenText = `${alt}  →  ${neu}`;
    } else {
      rollenText = `Neue Rolle:\n${neu}`;
    }

    /* =======================
       EMBED
    ======================= */

    const titles = {
      beförderung: "⬆️ Beförderung",
      degradierung: "⬇️ Degradierung",
      suspendierung: "⛔ Suspendierung",
      probezeit: "✅ Probezeit bestanden",
      abteilung: "🔄 Abteilungsänderung",
      entlassung: "🛑 Entlassung",
      abteilungsleitung: "👔 Abteilungsleitung",
      landeskriminalamt: "🏛️ Versetzung ins LKA"
    };

    const colors = {
      beförderung: "Green",
      degradierung: "Orange",
      suspendierung: "Red",
      probezeit: "Green",
      abteilung: "Blue",
      entlassung: "DarkRed",
      abteilungsleitung: "DarkBlue",
      landeskriminalamt: "DarkGreen"
    };

    const embed = new EmbedBuilder()
      .setTitle(titles[typ])
      .setColor(colors[typ])
      .setDescription(
`Sehr geehrte Kolleginnen und Kollegen,
sehr geehrte Polizeivollzugsbeamtinnen und Polizeivollzugsbeamte,

anbei erhalten Sie Informationen über interne Verwendungs- und Rangänderungen
Diese gelten ab dem ${new Date().toLocaleDateString('de-DE')}
Sollten fragen aufkommen, wenden Sie sich bitte an die verantwortliche Abteilung.
Bitte beachten Sie, dass diese Informationen vertraulich zu behandeln sind und nicht an unbefugte Dritte weitergegeben werden dürfen.



**Mitarbeiter:**  
${person}

**Interne Änderung:**  
${rollenText}

**Begründung:**  
${begruendung}

Mit freundlichen Grüßen  
${signatur}`
      )
      .setFooter({ text: "Landespolizei Düsseldorf" })
      .setTimestamp();

    await interaction.editReply({ embeds: [embed] });
  }
};
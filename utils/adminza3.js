module.exports = function isAdmin(member) {
    if (!member || !member.roles) return false;

    const adminRoles = [
        "1469116580368744488",
        "1469116670932156446",
        "1469116004876681288",
        "1468266856912523274",
        "1469117363960938707"
    ];

    return adminRoles.some(roleId =>
        member.roles.cache.has(roleId)
    );
};

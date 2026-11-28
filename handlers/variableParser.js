function parseVariables(text, interaction) {
    if (typeof text !== 'string' || !interaction) {
        return text;
    }

    const user = interaction.user;
    const guild = interaction.guild;
    const member = interaction.member;
    const channel = interaction.channel;

    const variables = {
        '{user}': user ? `<@${user.id}>` : 'Unknown User',
        '{user.id}': user?.id || 'Unknown',
        '{user.username}': user?.username || 'Unknown',
        '{user.tag}': user?.tag || user?.username || 'Unknown',
        '{user.displayName}': member?.displayName || user?.globalName || user?.username || 'Unknown',

        '{server}': guild?.name || 'Unknown Server',
        '{server.id}': guild?.id || 'Unknown',
        '{server.memberCount}': guild?.memberCount?.toString() || 'Unknown',
        '{server.owner}': guild?.ownerId ? `<@${guild.ownerId}>` : 'Unknown',

        '{channel}': channel ? `<#${channel.id}>` : 'Unknown Channel',
        '{channel.id}': channel?.id || 'Unknown',
        '{channel.name}': channel?.name || 'Unknown'
    };

    return text.replace(
        /\{user(?:\.id|\.username|\.tag|\.displayName)?\}|\{server(?:\.id|\.memberCount|\.owner)?\}|\{channel(?:\.id|\.name)?\}/g,
        match => variables[match] ?? match
    );
}

module.exports = { parseVariables };

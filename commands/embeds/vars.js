const {
    SlashCommandBuilder,
    EmbedBuilder,
    PermissionFlagsBits
} = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('vars')
        .setDescription('View available embed variables.')
        .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild),

    async execute(interaction) {
        const embed = new EmbedBuilder()
            .setColor('#5865F2')
            .setTitle('Axiora | Embed Variables')
            .setDescription(
                'Use these placeholders in your embed configurations. Axiora will replace them with actual Discord information when the embed is rendered.'
            )
            .addFields(
                {
                    name: 'User Variables',
                    value: [
                        '`{user}` – User mention',
                        '`{user.id}` – User ID',
                        '`{user.username}` – Username',
                        '`{user.tag}` – User tag',
                        '`{user.displayName}` – Display name'
                    ].join('\n')
                },
                {
                    name: 'Server Variables',
                    value: [
                        '`{server}` – Server name',
                        '`{server.id}` – Server ID',
                        '`{server.memberCount}` – Member count',
                        '`{server.owner}` – Server owner mention'
                    ].join('\n')
                },
                {
                    name: 'Channel Variables',
                    value: [
                        '`{channel}` – Channel mention',
                        '`{channel.id}` – Channel ID',
                        '`{channel.name}` – Channel name'
                    ].join('\n')
                }
            )
            .setFooter({
                text: 'Axiora Embed System'
            })
            .setTimestamp();

        await interaction.reply({
            embeds: [embed],
            ephemeral: true
        });
    }
};

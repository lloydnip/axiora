const {
    SlashCommandBuilder,
    EmbedBuilder,
    PermissionFlagsBits
} = require('discord.js');

const embedManager = require('../../systems/embeds/embedManager');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('embeds')
        .setDescription('View all saved embed configurations.')
        .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild),

    async execute(interaction) {
        try {
            const embeds = embedManager.getAll(interaction.guildId);

            if (!embeds.length) {
                return interaction.reply({
                    content: 'No saved embeds found. Use `/embed-create` to create one.',
                    ephemeral: true
                });
            }

            const response = new EmbedBuilder()
                .setColor('#5865F2')
                .setTitle('Axiora | Saved Embeds')
                .setDescription(
                    embeds.slice(0, 25).map((embed, index) =>
                        `**${index + 1}. ${embed.name}**\nUID: \`${embed.uid}\``
                    ).join('\n\n')
                )
                .setFooter({
                    text: `Total saved embeds: ${embeds.length}`
                })
                .setTimestamp();

            if (embeds.length > 25) {
                response.addFields({
                    name: 'Note',
                    value: 'Only the first 25 embeds are displayed.'
                });
            }

            await interaction.reply({
                embeds: [response],
                ephemeral: true
            });
        } catch (error) {
            console.error('[EMBEDS COMMAND]', error);

            await interaction.reply({
                content: 'An error occurred while retrieving your embeds.',
                ephemeral: true
            });
        }
    }
};

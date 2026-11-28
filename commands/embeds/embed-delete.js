
const {
    SlashCommandBuilder,
    EmbedBuilder,
    PermissionFlagsBits,
    ActionRowBuilder,
    ButtonBuilder,
    ButtonStyle
} = require('discord.js');

const embedManager = require('../../systems/embeds/embedManager');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('embed-delete')
        .setDescription('Delete an existing embed configuration.')
        .addStringOption(option =>
            option
                .setName('uid')
                .setDescription('UID of the embed to delete.')
                .setRequired(true)
                .setMaxLength(10)
        )
        .setDefaultMemberPermissions(
            PermissionFlagsBits.ManageGuild
        ),

    async execute(interaction) {
        const uid = interaction.options.getString('uid');

        try {
            // Check if embed exists
            const embed = embedManager.get(
                interaction.guildId,
                uid
            );

            if (!embed) {
                return interaction.reply({
                    content: '❌ Embed not found. Please check the UID.',
                    ephemeral: true
                });
            }

            // Confirmation embed
            const confirmation = new EmbedBuilder()
                .setColor('#ED4245')
                .setTitle('Delete Embed Configuration')
                .setDescription(
                    'Are you sure you want to delete this embed configuration?'
                )
                .addFields(
                    {
                        name: 'Embed Name',
                        value: embed.name,
                        inline: true
                    },
                    {
                        name: 'Embed UID',
                        value: `\`${embed.uid}\``,
                        inline: true
                    }
                )
                .setFooter({
                    text: 'This action cannot be undone.'
                })
                .setTimestamp();

            // Confirmation buttons
            const buttons = new ActionRowBuilder()
                .addComponents(
                    new ButtonBuilder()
                        .setCustomId('embed_delete_confirm')
                        .setLabel('Confirm Delete')
                        .setStyle(ButtonStyle.Danger),

                    new ButtonBuilder()
                        .setCustomId('embed_delete_cancel')
                        .setLabel('Cancel')
                        .setStyle(ButtonStyle.Secondary)
                );

            await interaction.reply({
                embeds: [confirmation],
                components: [buttons],
                ephemeral: true
            });

            const message = await interaction.fetchReply();

            // Wait for button interaction
            const response = await message.awaitMessageComponent({
                filter: button =>
                    button.user.id === interaction.user.id,
                time: 30000
            });

            if (response.customId === 'embed_delete_confirm') {

                // Recheck database
                const existing = embedManager.get(
                    interaction.guildId,
                    uid
                );

                if (!existing) {
                    return response.update({
                        content: '❌ Embed not found. It may have already been deleted.',
                        embeds: [],
                        components: []
                    });
                }

                // Delete embed
                const deleted = embedManager.delete(
                    interaction.guildId,
                    uid
                );

                if (deleted) {
                    const success = new EmbedBuilder()
                        .setColor('#57F287')
                        .setTitle('Embed Deleted Successfully')
                        .setDescription(
                            `The embed **${embed.name}** has been deleted.`
                        )
                        .addFields({
                            name: 'Deleted UID',
                            value: `\`${uid}\``
                        })
                        .setTimestamp();

                    return response.update({
                        embeds: [success],
                        components: []
                    });
                }

                return response.update({
                    content: '❌ Failed to delete the embed. Please try again.',
                    embeds: [],
                    components: []
                });
            }

            // Cancel deletion
            if (response.customId === 'embed_delete_cancel') {
                const cancelled = new EmbedBuilder()
                    .setColor('#FEE75C')
                    .setTitle('Deletion Cancelled')
                    .setDescription(
                        'Your embed configuration was not deleted.'
                    );

                return response.update({
                    embeds: [cancelled],
                    components: []
                });
            }

        } catch (error) {

            // Confirmation timeout
            if (
                error.code === 'InteractionCollectorError' ||
                error.name === 'CollectorError'
            ) {
                return interaction.editReply({
                    content: '⌛ Confirmation expired. No changes were made.',
                    embeds: [],
                    components: []
                }).catch(() => {});
            }

            console.error('[EMBED DELETE ERROR]', error);

            const errorMessage = {
                content: '❌ An unexpected error occurred while deleting the embed.',
                embeds: [],
                components: []
            };

            if (interaction.replied || interaction.deferred) {
                await interaction.editReply(errorMessage).catch(() => {});
            } else {
                await interaction.reply({
                    ...errorMessage,
                    ephemeral: true
                }).catch(() => {});
            }
        }
    }
};


const {
    SlashCommandBuilder,
    EmbedBuilder,
    PermissionFlagsBits
} = require('discord.js');

const embedManager = require('../../systems/embeds/embedManager');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('embed-create')
        .setDescription('Create a new embed configuration.')
        .addStringOption(option =>
            option
                .setName('name')
                .setDescription('Name of your embed.')
                .setRequired(true)
                .setMaxLength(50)
        )
        .setDefaultMemberPermissions(
            PermissionFlagsBits.ManageGuild
        ),

    async execute(interaction) {
        const name = interaction.options.getString('name');

        try {
            const embed = embedManager.create(
                interaction.guildId,
                name,
                interaction.user.id
            );

            const response = new EmbedBuilder()
                .setColor('#57F287')
                .setTitle('Embed Created Successfully')
                .setDescription(
                    `Your embed configuration has been created.`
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
                    text: 'Axiora Embed System'
                })
                .setTimestamp();

            await interaction.reply({
                embeds: [response],
                ephemeral: true
            });

        } catch (error) {
            console.error('[EMBED CREATE]', error);

            await interaction.reply({
                content: 'An error occurred while creating the embed.',
                ephemeral: true
            });
        }
    }
};

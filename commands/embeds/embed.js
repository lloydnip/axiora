
const {
    SlashCommandBuilder,
    EmbedBuilder,
    PermissionFlagsBits
} = require('discord.js');

const embedManager = require('../../systems/embeds/embedManager');
const { parseVariables } = require('../../systems/embeds/variableParser');

const command = new SlashCommandBuilder()
    .setName('embed')
    .setDescription('Configure your saved embed.')
    .setDefaultMemberPermissions(
        PermissionFlagsBits.ManageGuild
    );

function getEmbed(interaction) {
    const uid = interaction.options.getString('uid');

    return embedManager.get(interaction.guildId, uid);
}

function isValidURL(value) {
    try {
        const url = new URL(value);
        return ['http:', 'https:'].includes(url.protocol);
    } catch {
        return false;
    }
}

function buildEmbed(config, interaction) {
    const embed = new EmbedBuilder()
        .setColor(config.color || '#5865F2');

    if (config.title) {
        embed.setTitle(parseVariables(config.title, interaction));
    }

    if (config.description) {
        embed.setDescription(parseVariables(config.description, interaction));
    }

    if (config.author?.name) {
        const author = {
            name: parseVariables(config.author.name, interaction)
        };

        if (config.author.icon) author.iconURL = config.author.icon;
        if (config.author.url) author.url = config.author.url;

        embed.setAuthor(author);
    }

    if (config.footer?.text) {
        const footer = {
            text: parseVariables(config.footer.text, interaction)
        };

        if (config.footer.icon) footer.iconURL = config.footer.icon;

        embed.setFooter(footer);
    }

    if (config.thumbnail) embed.setThumbnail(config.thumbnail);
    if (config.image) embed.setImage(config.image);
    if (config.url) embed.setURL(config.url);
    if (config.timestamp) embed.setTimestamp();

    if (config.fields?.length) {
        embed.addFields(
            config.fields.map(field => ({
                name: parseVariables(field.name, interaction),
                value: parseVariables(field.value, interaction),
                inline: field.inline ?? false
            }))
        );
    }

    return embed;
}

command.addSubcommand(subcommand =>
    subcommand
        .setName('title')
        .setDescription('Configure the embed title.')
        .addStringOption(option =>
            option.setName('uid')
                .setDescription('Embed UID.')
                .setRequired(true)
        )
        .addStringOption(option =>
            option.setName('text')
                .setDescription('New embed title.')
                .setRequired(true)
                .setMaxLength(256)
        )
);

command.addSubcommand(subcommand =>
    subcommand
        .setName('description')
        .setDescription('Configure the embed description.')
        .addStringOption(option =>
            option.setName('uid')
                .setDescription('Embed UID.')
                .setRequired(true)
        )
        .addStringOption(option =>
            option.setName('text')
                .setDescription('New embed description.')
                .setRequired(true)
                .setMaxLength(4000)
        )
);

command.addSubcommand(subcommand =>
    subcommand
        .setName('author')
        .setDescription('Configure the embed author.')
        .addStringOption(option =>
            option.setName('uid')
                .setDescription('Embed UID.')
                .setRequired(true)
        )
        .addStringOption(option =>
            option.setName('name')
                .setDescription('Author name.')
                .setRequired(true)
                .setMaxLength(256)
        )
        .addStringOption(option =>
            option.setName('icon')
                .setDescription('Author icon URL.')
        )
        .addStringOption(option =>
            option.setName('url')
                .setDescription('Author hyperlink.')
        )
);

command.addSubcommand(subcommand =>
    subcommand
        .setName('footer')
        .setDescription('Configure the embed footer.')
        .addStringOption(option =>
            option.setName('uid')
                .setDescription('Embed UID.')
                .setRequired(true)
        )
        .addStringOption(option =>
            option.setName('text')
                .setDescription('Footer text.')
                .setRequired(true)
                .setMaxLength(2048)
        )
        .addStringOption(option =>
            option.setName('icon')
                .setDescription('Footer icon URL.')
        )
);

command.addSubcommand(subcommand =>
    subcommand
        .setName('color')
        .setDescription('Change the embed color.')
        .addStringOption(option =>
            option.setName('uid')
                .setDescription('Embed UID.')
                .setRequired(true)
        )
        .addStringOption(option =>
            option.setName('color')
                .setDescription('Hex color, e.g. #5865F2.')
                .setRequired(true)
                .setMaxLength(7)
        )
);

command.addSubcommand(subcommand =>
    subcommand
        .setName('timestamp')
        .setDescription('Enable or disable embed timestamp.')
        .addStringOption(option =>
            option.setName('uid')
                .setDescription('Embed UID.')
                .setRequired(true)
        )
        .addBooleanOption(option =>
            option.setName('enabled')
                .setDescription('Enable timestamp?')
                .setRequired(true)
        )
);

command.addSubcommand(subcommand =>
    subcommand
        .setName('img')
        .setDescription('Configure embed images.')
        .addStringOption(option =>
            option.setName('uid')
                .setDescription('Embed UID.')
                .setRequired(true)
        )
        .addStringOption(option =>
            option.setName('type')
                .setDescription('Image type.')
                .setRequired(true)
                .addChoices(
                    { name: 'Thumbnail', value: 'thumbnail' },
                    { name: 'Main Image', value: 'image' }
                )
        )
        .addStringOption(option =>
            option.setName('link')
                .setDescription('Image URL.')
                .setRequired(true)
        )
);

command.addSubcommand(subcommand =>
    subcommand
        .setName('url')
        .setDescription('Configure the embed hyperlink.')
        .addStringOption(option =>
            option.setName('uid')
                .setDescription('Embed UID.')
                .setRequired(true)
        )
        .addStringOption(option =>
            option.setName('link')
                .setDescription('Embed URL.')
                .setRequired(true)
        )
);

command.addSubcommand(subcommand =>
    subcommand
        .setName('field')
        .setDescription('Add a field to the embed.')
        .addStringOption(option =>
            option.setName('uid')
                .setDescription('Embed UID.')
                .setRequired(true)
        )
        .addStringOption(option =>
            option.setName('name')
                .setDescription('Field name.')
                .setRequired(true)
                .setMaxLength(256)
        )
        .addStringOption(option =>
            option.setName('value')
                .setDescription('Field value.')
                .setRequired(true)
                .setMaxLength(1024)
        )
        .addBooleanOption(option =>
            option.setName('inline')
                .setDescription('Display field inline?')
        )
);

command.addSubcommand(subcommand =>
    subcommand
        .setName('preview')
        .setDescription('Preview your configured embed.')
        .addStringOption(option =>
            option.setName('uid')
                .setDescription('Embed UID.')
                .setRequired(true)
        )
);

module.exports = {
    data: command,

    async execute(interaction) {
        const subcommand = interaction.options.getSubcommand();

        try {
            const embed = getEmbed(interaction);

            if (!embed) {
                return interaction.reply({
                    content: '❌ Embed not found. Check your UID.',
                    ephemeral: true
                });
            }

            const config = embed.config;

            if (subcommand === 'title') {
                const text = interaction.options.getString('text');

                embedManager.update(
                    interaction.guildId,
                    embed.uid,
                    { title: text }
                );
            }

            else if (subcommand === 'description') {
                const text = interaction.options.getString('text');

                embedManager.update(
                    interaction.guildId,
                    embed.uid,
                    { description: text }
                );
            }

            else if (subcommand === 'author') {
                const name = interaction.options.getString('name');
                const icon = interaction.options.getString('icon');
                const url = interaction.options.getString('url');

                if (icon && !isValidURL(icon)) {
                    return interaction.reply({
                        content: '❌ Invalid author icon URL.',
                        ephemeral: true
                    });
                }

                if (url && !isValidURL(url)) {
                    return interaction.reply({
                        content: '❌ Invalid author URL.',
                        ephemeral: true
                    });
                }

                embedManager.update(
                    interaction.guildId,
                    embed.uid,
                    {
                        author: {
                            name,
                            icon,
                            url
                        }
                    }
                );
            }

            else if (subcommand === 'footer') {
                const text = interaction.options.getString('text');
                const icon = interaction.options.getString('icon');

                if (icon && !isValidURL(icon)) {
                    return interaction.reply({
                        content: '❌ Invalid footer icon URL.',
                        ephemeral: true
                    });
                }

                embedManager.update(
                    interaction.guildId,
                    embed.uid,
                    {
                        footer: {
                            text,
                            icon
                        }
                    }
                );
            }

            else if (subcommand === 'color') {
                const color = interaction.options.getString('color');

                if (!/^#[0-9A-Fa-f]{6}$/.test(color)) {
                    return interaction.reply({
                        content: '❌ Invalid color. Use HEX format, e.g. #5865F2.',
                        ephemeral: true
                    });
                }

                embedManager.update(
                    interaction.guildId,
                    embed.uid,
                    { color }
                );
            }

            else if (subcommand === 'timestamp') {
                const enabled = interaction.options.getBoolean('enabled');

                embedManager.update(
                    interaction.guildId,
                    embed.uid,
                    { timestamp: enabled }
                );
            }

            else if (subcommand === 'img') {
                const type = interaction.options.getString('type');
                const link = interaction.options.getString('link');

                if (!isValidURL(link)) {
                    return interaction.reply({
                        content: '❌ Invalid image URL.',
                        ephemeral: true
                    });
                }

                embedManager.update(
                    interaction.guildId,
                    embed.uid,
                    { [type]: link }
                );
            }

            else if (subcommand === 'url') {
                const link = interaction.options.getString('link');

                if (!isValidURL(link)) {
                    return interaction.reply({
                        content: '❌ Invalid embed URL.',
                        ephemeral: true
                    });
                }

                embedManager.update(
                    interaction.guildId,
                    embed.uid,
                    { url: link }
                );
            }

            else if (subcommand === 'field') {
                const name = interaction.options.getString('name');
                const value = interaction.options.getString('value');
                const inline = interaction.options.getBoolean('inline') ?? false;

                if (config.fields.length >= 25) {
                    return interaction.reply({
                        content: '❌ Maximum of 25 embed fields reached.',
                        ephemeral: true
                    });
                }

                const fields = [
                    ...config.fields,
                    { name, value, inline }
                ];

                embedManager.update(
                    interaction.guildId,
                    embed.uid,
                    { fields }
                );
            }

            else if (subcommand === 'preview') {
                return interaction.reply({
                    embeds: [buildEmbed(config)],
                    ephemeral: true
                });
            }

            const updated = embedManager.get(
                interaction.guildId,
                embed.uid
            );

            return interaction.reply({
                content: `✅ Successfully updated **${embed.name}** (\`${embed.uid}\`).`,
                embeds: [buildEmbed(updated.config)],
                ephemeral: true
            });

        } catch (error) {
            console.error('[EMBED CONFIG ERROR]', error);

            const reply = {
                content: '❌ An error occurred while configuring the embed.',
                ephemeral: true
            };

            if (interaction.replied || interaction.deferred) {
                return interaction.followUp(reply);
            }

            return interaction.reply(reply);
        }
    }
};

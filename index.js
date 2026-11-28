
require('dotenv').config();

const {
    Client,
    GatewayIntentBits,
    Events
} = require('discord.js');

const loadCommands = require('./handlers/commandHandler');

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMembers
    ]
});

async function startBot() {
    try {
        console.log('================================');
        console.log('       AXIORA BOT STARTUP       ');
        console.log('================================');

        await loadCommands(client);

        client.once(Events.ClientReady, readyClient => {
            console.log('================================');
            console.log(`Logged in as: ${readyClient.user.tag}`);
            console.log(`Bot ID: ${readyClient.user.id}`);
            console.log(`Servers: ${readyClient.guilds.cache.size}`);
            console.log('Status: Online');
            console.log('================================');
        });

        client.on(Events.InteractionCreate, async interaction => {

            if (interaction.isChatInputCommand()) {
                const command = client.commands.get(
                    interaction.commandName
                );

                if (!command) {
                    return interaction.reply({
                        content: ':x: | This command is not available.',
                        ephemeral: true
                    }).catch(() => {});
                }

                try {
                    await command.execute(interaction);
                } catch (error) {
                    console.error(
                        `[COMMAND ERROR] ${interaction.commandName}`,
                        error
                    );

                    const reply = {
                        content: ':x: | An unexpected error occurred while executing this command.',
                        ephemeral: true
                    };

                    if (interaction.replied || interaction.deferred) {
                        await interaction.followUp(reply).catch(() => {});
                    } else {
                        await interaction.reply(reply).catch(() => {});
                    }
                }
            }

        });

        await client.login(process.env.TOKEN);

    } catch (error) {
        console.error('[STARTUP ERROR]', error);
        process.exitCode = 1;
    }
}

startBot();

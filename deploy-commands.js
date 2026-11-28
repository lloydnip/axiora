require('dotenv').config();

const fs = require('fs');
const path = require('path');

const {
    REST,
    Routes
} = require('discord.js');

const commands = [];

const commandsPath = path.join(__dirname, 'commands');

async function loadCommands() {
    const folders = fs.readdirSync(commandsPath);

    for (const folder of folders) {
        const folderPath = path.join(commandsPath, folder);

        if (!fs.statSync(folderPath).isDirectory()) continue;

        const files = fs.readdirSync(folderPath)
            .filter(file => file.endsWith('.js'));

        for (const file of files) {
            const filePath = path.join(folderPath, file);
            const command = require(filePath);

            if (!command.data || !command.execute) {
                console.warn(`[SKIPPED] ${file}`);
                continue;
            }

            commands.push(command.data.toJSON());

            console.log(`[LOADED] ${command.data.name}`);
        }
    }
}

async function deployCommands() {
    try {
        if (!process.env.TOKEN || !process.env.CLIENT_ID) {
            throw new Error('Missing TOKEN or CLIENT_ID in .env');
        }

        await loadCommands();

        const rest = new REST({ version: '10' })
            .setToken(process.env.TOKEN);

        const route = process.env.GUILD_ID
            ? Routes.applicationGuildCommands(
                process.env.CLIENT_ID,
                process.env.GUILD_ID
            )
            : Routes.applicationCommands(
                process.env.CLIENT_ID
            );

        console.log('\n[AXIORA] Deploying slash commands...');

        await rest.put(route, {
            body: commands
        });

        console.log('\n================================');
        console.log('   AXIORA COMMAND DEPLOYMENT');
        console.log('================================');
        console.log(`Commands: ${commands.length}`);
        console.log(`Status: Successfully Deployed`);
        console.log(`Type: ${process.env.GUILD_ID ? 'Guild' : 'Global'}`);
        console.log('================================');

    } catch (error) {
        console.error('[DEPLOY ERROR]', error);
        process.exitCode = 1;
    }
}

deployCommands();

const fs = require('fs');
const path = require('path');

module.exports = async (client) => {
    client.commands = new Map();

    const commandsPath = path.join(__dirname, '../commands');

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
                console.warn(`[COMMAND] Invalid command: ${file}`);
                continue;
            }

            client.commands.set(command.data.name, command);

            console.log(`[COMMAND] Loaded: ${command.data.name}`);
        }
    }
};

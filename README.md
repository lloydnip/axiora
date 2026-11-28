# **Project: Axiora (All-in-One) Discord Bot**

> This Markdown document will serve as the command guide for the bot. Development will be handled by **Phase(s)**, which will be detailed below.

---

## **Phase 1 - Embed System**

This system will allow staffs/organizers to create an embed for a specific event such as Welcome, Booster, and many more.

### Commands

`/embed-create` - Creates a dynamic embed message on the bot's database.

**Example Usage:** `/embed-create name: Welcome`

> After embed creation, the system will give the embed a UID for better data storing.

`/embed-delete` - Deletes an embed message on the bot's database.

**Example Usage:** `/embed-delete uid: 123456`

`/embed` - Configure the embed's fields such as Author, Title, Description, Footer, and etc.

**Subcommands:**
- `/embed author`
- `/embed title`
- `/embed description`
- `/embed footer`
- `/embed timestamp`
- `/embed img`

**Example Usage:**
- `/embed uid: 123456 title: {user} Welcome to {server}!`
- `/embed uid: 123456 img: thumbnail link: https://your-image-link.com`

> If the fields are associated with long characters, they will be handled through modals. Image files are also supported.

`/embeds` - View all registered embeds on the bot's database along with their UIDs.

`/embed-set` - Assign an embed for a specific event such as Welcome.

**Example Usage:**
- `/embed-set uid: 123456 event: Welcome channel: #welcome`
- `/embed-set uid: 789123 event: Boosting channel: #booster`

`/vars` - View all available variables for text formatting. For example, `{user}` returns the user's username.

---

## **Phase 2 - Security System**

This system will allow server administrators and authorized staff to configure, manage, and monitor all security-related features of Axiora. It aims to protect Discord servers against raids, spam, malicious users, unauthorized staff actions, and server destruction.

### Main Command

`/security` - Main command for accessing and managing all security configurations.

**Subcommands:**

- `/security view` - View all security configurations.
- `/security setup` - Start the security setup wizard.
- `/security enable` - Enable a security module.
- `/security disable` - Disable a security module.
- `/security reset` - Reset security configurations.
- `/security status` - View the current security status.
- `/security logs` - View recent security incidents.
- `/security test` - Test security configurations.

**Example Usage:**
- `/security view`
- `/security status`
- `/security setup`
- `/security logs`

### A. Verification System

Protects the server from bots, fake accounts, and suspicious members.

**Commands:**
- `/security verification enable`
- `/security verification disable`
- `/security verification setup`
- `/security verification role`
- `/security verification channel`
- `/security verification method`
- `/security verification timeout`
- `/security verification logs`

**Features:**
- Button Verification
- CAPTCHA Verification
- Question-Based Verification
- Account Age Verification
- Combined Verification
- Automatic Role Assignment
- Verification Timeout
- Verification Logs

### B. Anti-Nuke System

Protects the server from users or compromised accounts attempting to destroy it.

**Commands:**
- `/security antinuke enable`
- `/security antinuke disable`
- `/security antinuke config`
- `/security antinuke whitelist add`
- `/security antinuke whitelist remove`
- `/security antinuke whitelist list`
- `/security antinuke threshold`
- `/security antinuke punishment`
- `/security antinuke logs`

**Features:**
- Mass Channel Deletion Protection
- Mass Channel Creation Protection
- Mass Role Deletion Protection
- Mass Role Creation Protection
- Mass Ban Protection
- Mass Kick Protection
- Webhook Protection
- Unauthorized Bot Addition Protection
- Server Settings Modification Protection
- Permission Escalation Protection
- Configurable Punishments
- Trusted User Whitelist

### C. Anti-Raid System

Detects and prevents coordinated server raids.

**Commands:**
- `/security antiraid enable`
- `/security antiraid disable`
- `/security antiraid config`
- `/security antiraid threshold`
- `/security antiraid lockdown`
- `/security antiraid unlock`
- `/security antiraid logs`

**Features:**
- Mass Join Detection
- Suspicious Account Detection
- Automatic Server Lockdown
- Temporary Verification Requirements
- Raid Alerts
- Configurable Join Thresholds
- Raid Incident Logs

### D. Anti-Spam System

Prevents members from flooding channels with unwanted messages.

**Commands:**
- `/security antispam enable`
- `/security antispam disable`
- `/security antispam config`
- `/security antispam threshold`
- `/security antispam punishment`
- `/security antispam whitelist`
- `/security antispam logs`

**Features:**
- Message Flooding Detection
- Duplicate Message Detection
- Mention Spam Detection
- Emoji Spam Detection
- Caps Spam Detection
- Link Spam Detection
- Configurable Punishments
- Spam Incident Logs

### E. Anti-Link System

Controls links shared by server members.

**Commands:**
- `/security antilink enable`
- `/security antilink disable`
- `/security antilink config`
- `/security antilink whitelist add`
- `/security antilink whitelist remove`
- `/security antilink whitelist list`
- `/security antilink punishment`

**Features:**
- Discord Invite Blocking
- Malicious Link Detection
- Domain Filtering
- Custom Allowed Domains
- Trusted Role Exemptions
- Configurable Punishments

### F. Anti-Alt System

Detects suspicious alternate accounts based on available account information and activity patterns.

**Commands:**
- `/security antialt enable`
- `/security antialt disable`
- `/security antialt config`
- `/security antialt minimum-age`
- `/security antialt punishment`
- `/security antialt logs`

**Features:**
- Account Age Checking
- Newly Created Account Detection
- Suspicious Joining Pattern Detection
- Optional Verification Requirement
- Configurable Minimum Account Age
- Detection Logs

> Note: Discord does not provide reliable alternate-account identity detection. This system will identify suspicious patterns rather than guarantee alt-account detection.

### G. Anti-Mention System

Prevents users from abusing mentions.

**Commands:**
- `/security antimention enable`
- `/security antimention disable`
- `/security antimention config`
- `/security antimention threshold`
- `/security antimention punishment`

**Features:**
- @everyone Protection
- @here Protection
- Mass Role Mention Detection
- Mass User Mention Detection
- Configurable Mention Limits

### H. Anti-Webhook System

Protects the server from unauthorized webhook activity.

**Commands:**
- `/security antiwebhook enable`
- `/security antiwebhook disable`
- `/security antiwebhook config`
- `/security antiwebhook whitelist`
- `/security antiwebhook logs`

**Features:**
- Unauthorized Webhook Creation Detection
- Webhook Deletion Detection
- Webhook Modification Detection
- Trusted User Whitelist
- Webhook Incident Logs

### J. Security Dashboard

`/security view` - Displays an interactive Discord embed containing security configurations, statistics, and management controls.

**Dashboard Sections:**
- Security Overview
- Verification Settings
- Anti-Nuke Settings
- Anti-Raid Settings
- Anti-Spam Settings
- Anti-Link Settings
- Anti-Alt Settings
- Anti-Mention Settings
- Anti-Webhook Settings
- Security Logs
- Security Statistics

**Dashboard Components:**
- Enable/Disable Buttons
- Configuration Dropdowns
- Module Selection Menu
- Refresh Button
- Security Status Indicators
- Pagination for Logs

### K. Security Configuration Requirements

- Administrator-Only Configuration
- Per-Server Security Configurations
- Persistent Database Storage
- Security Incident Logging
- Configuration Change Logging
- Whitelist Management
- Configurable Detection Thresholds
- Configurable Punishments
- Emergency Recovery System
- False-Positive Protection
- Permission and Bot Capability Checks

---

## **Future Phases**

> Upcoming phases and features will be documented here as Axiora's development progresses.

- Phase 3 - To Be Announced
- Phase 4 - To Be Announced
- Phase 5 - To Be Announced

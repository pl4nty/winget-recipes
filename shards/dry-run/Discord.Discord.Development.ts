export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://updates.discord.com/distributions/app/manifests/latest?channel=development&platform=win&arch=x64',
		regex: /\/win\/x\d+\/(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://development.dl2.discordapp.net/distro/app/development/win/x64/{version}/DiscordDevelopmentSetup.exe',
	],
});

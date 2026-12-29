export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://updates.discord.com/distributions/app/manifests/latest?channel=development&platform=win&arch=arm64',
		regex: /\/win\/arm\d+\/(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://development.dl2.discordapp.net/distro/app/development/win/arm64/{version}/DiscordDevelopmentSetup.exe',
	],
});

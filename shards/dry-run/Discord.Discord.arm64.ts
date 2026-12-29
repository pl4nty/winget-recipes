export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://updates.discord.com/distributions/app/manifests/latest?channel=stable&platform=win&arch=arm64',
		regex: /\/win\/arm\d+\/(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://stable.dl2.discordapp.net/distro/app/stable/win/arm64/{version}/DiscordSetup.exe',
	],
});

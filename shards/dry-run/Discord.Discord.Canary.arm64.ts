export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://updates.discord.com/distributions/app/manifests/latest?channel=canary&platform=win&arch=arm64',
		regex: /\/win\/arm\d+\/(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://canary.dl2.discordapp.net/distro/app/canary/win/arm64/{version}/DiscordCanarySetup.exe',
	],
});

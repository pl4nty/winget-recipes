export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://updates.discord.com/distributions/app/manifests/latest?channel=canary&platform=win&arch=x64',
		regex: /\/win\/x\d+\/(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://canary.dl2.discordapp.net/distro/app/canary/win/x64/{version}/DiscordCanarySetup.exe',
	],
});

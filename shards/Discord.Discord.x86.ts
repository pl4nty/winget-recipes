export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: [
			'https://discord.com/api/downloads/distributions/app/installers/latest?channel=stable&platform=win&arch=x86',
		],
		regex: /\/win\/x86\/(?<version>\d+(?:\.\d+)+)\/DiscordSetup\.exe$/i,
	},
});

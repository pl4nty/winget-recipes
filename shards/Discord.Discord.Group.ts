function discord(channel: string, name: string) {
	return defineShard({
		strategy: 'redirect-match',
		redirectMatch: {
			url: [
				`https://discord.com/api/downloads/distributions/app/installers/latest?channel=${channel}&platform=win&arch=x86`,
			],
			regex: new RegExp(String.raw`\/win\/x86\/(\d+(?:\.\d+)+)\/${name}\.exe$`, 'i'),
		},
	});
}

export default {
	'Discord.Discord.Canary.x86': discord('canary', 'DiscordCanarySetup'),
	'Discord.Discord.Development.x86': defineShard({
		strategy: 'redirect-match',
		redirectMatch: {
			url: [
				'https://discord.com/api/downloads/distributions/app/installers/latest?channel=development&platform=win&arch=x86',
			],
			regex: /\/development\/win\/x86\/(\d+(?:\.\d+)+)\//i,
		},
	}),
	'Discord.Discord.PTB.x86': discord('ptb', 'DiscordPTBSetup'),
	'Discord.Discord.x86': defineShard({
		strategy: 'redirect-match',
		redirectMatch: {
			url: [
				'https://discord.com/api/downloads/distributions/app/installers/latest?channel=stable&platform=win&arch=x86',
			],
			regex: /\/win\/x86\/(?<version>\d+(?:\.\d+)+)\/DiscordSetup\.exe$/i,
		},
	}),
};

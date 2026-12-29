export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://updates.discord.com/distributions/app/manifests/latest?channel=ptb&platform=win&arch=arm64',
		regex: /\/win\/arm\d+\/(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://ptb.dl2.discordapp.net/distro/app/ptb/win/arm64/{version}/DiscordPTBSetup.exe'],
});

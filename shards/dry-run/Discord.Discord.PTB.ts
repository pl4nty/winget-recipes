export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://updates.discord.com/distributions/app/manifests/latest?channel=ptb&platform=win&arch=x64',
		regex: /\/win\/x\d+\/(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://ptb.dl2.discordapp.net/distro/app/ptb/win/x64/{version}/DiscordPTBSetup.exe'],
});

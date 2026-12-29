export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://updates.discord.com/distributions/app/manifests/latest?channel=stable&platform=win&arch=x64',
		regex: /\/win\/x\d+\/(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://stable.dl2.discordapp.net/distro/app/stable/win/x64/{version}/DiscordSetup.exe'],
});

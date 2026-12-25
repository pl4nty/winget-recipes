export default defineShard({
	strategy: 'github-release',
	github: {
		owner: '8LWXpg',
		repo: 'CmdPal-ProcessKiller',
	},
	urls: [
		'https://github.com/8LWXpg/CmdPal-ProcessKiller/releases/download/{github.rawTag}/8LWXpg.ProcessKillerforCommandPalette_{version}.0.Msixbundle',
	],
});

export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'theflames-presence',
		repo: 'flame-launcher',
	},
	urls: [
		'https://github.com/theflames-presence/flame-launcher/releases/download/v{version}/Flame-Launcher.-v{version}.-setup-x64.exe',
		'https://github.com/theflames-presence/flame-launcher/releases/download/v{version}/Flame-Launcher.-v{version}.-setup-x32.exe',
	],
});

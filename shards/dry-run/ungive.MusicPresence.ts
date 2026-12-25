export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ungive',
		repo: 'discord-music-presence',
	},
	urls: [
		'https://github.com/ungive/discord-music-presence/releases/download/v{version}/musicpresence-{version}-windows-x64-installer.exe',
	],
});

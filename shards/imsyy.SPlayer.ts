export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'SPlayer-Dev',
		repo: 'SPlayer',
	},
	urls: [
		'https://github.com/SPlayer-Dev/SPlayer/releases/download/{github.rawTag}/SPlayer-{version}-arm64-setup.exe',
		'https://github.com/SPlayer-Dev/SPlayer/releases/download/{github.rawTag}/SPlayer-{version}-x64-setup.exe',
	],
});

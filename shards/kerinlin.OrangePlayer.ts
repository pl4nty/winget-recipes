export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Kerinlin',
		repo: 'localMusicPlayer',
	},
	urls: [
		'https://github.com/Kerinlin/localMusicPlayer/releases/download/{github.rawTag}/OrangePlayer-Setup-{version}.exe',
	],
});

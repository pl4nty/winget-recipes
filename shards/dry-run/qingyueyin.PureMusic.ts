export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'qingyueyin',
		repo: 'Pure-music',
	},
	urls: [
		'https://github.com/qingyueyin/Pure-music/releases/download/v{version}/pure_music_{version}_release_installer.exe',
	],
});

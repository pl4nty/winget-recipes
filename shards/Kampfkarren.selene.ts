export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Kampfkarren',
		repo: 'selene',
	},
	urls: [
		'https://github.com/Kampfkarren/selene/releases/download/{github.rawTag}/selene-{version}-windows.zip',
	],
});

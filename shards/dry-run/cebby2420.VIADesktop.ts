export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'cebby2420',
		repo: 'via-desktop',
	},
	urls: [
		'https://github.com/cebby2420/via-desktop/releases/download/v{version}/via-desktop-{version}.Setup.exe',
	],
});

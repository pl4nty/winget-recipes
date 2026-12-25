export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'garethgeorge',
		repo: 'backrest',
	},
	urls: [
		'https://github.com/garethgeorge/backrest/releases/download/{github.rawTag}/BackrestSetup-x86_64.exe',
	],
});

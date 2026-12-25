export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Sora-bluesky',
		repo: 'InstaRec',
	},
	urls: [
		'https://github.com/Sora-bluesky/InstaRec/releases/download/v{version}/InstaRec-Setup.exe',
	],
});

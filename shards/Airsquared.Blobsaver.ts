export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'airsquared',
		repo: 'blobsaver',
	},
	urls: [
		'https://github.com/airsquared/blobsaver/releases/download/{github.rawTag}/blobsaver-{version}.exe',
	],
});

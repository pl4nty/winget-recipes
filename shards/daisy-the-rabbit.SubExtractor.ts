export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'daisy-the-rabbit',
		repo: 'SubExtractor',
	},
	urls: [
		'https://github.com/daisy-the-rabbit/SubExtractor/releases/download/{github.rawTag}/SubExtractor-v{version}.zip',
	],
});

export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'socialmediatvtweet-tech',
		repo: 'download-format',
	},
	version: '{version}.0',
	urls: [
		'https://github.com/socialmediatvtweet-tech/download-format/releases/download/{github.rawTag}/osldown.exe',
	],
});

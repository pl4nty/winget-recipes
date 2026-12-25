export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'WillyJL',
		repo: 'F95Checker',
	},
	urls: [
		'https://github.com/WillyJL/F95Checker/releases/download/{version}/F95Checker-Windows.zip',
	],
});

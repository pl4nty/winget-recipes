export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'nassiharel',
		repo: 'klim',
	},
	urls: [
		'https://github.com/nassiharel/klim/releases/download/v{version}/klim_{version}_windows_amd64.zip',
	],
});

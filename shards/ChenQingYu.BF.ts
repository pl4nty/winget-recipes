export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'chen-qingyu',
		repo: 'bf',
	},
	urls: [
		'https://github.com/chen-qingyu/bf/releases/download/{github.rawTag}/bf-{version}-win64.exe',
	],
});

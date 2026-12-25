export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'szchkt',
		repo: 'leaklog',
	},
	urls: [
		'https://github.com/szchkt/leaklog/releases/download/v{version}/Leaklog-{version}-win64.exe',
	],
});

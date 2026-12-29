export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ronaldgoodchild',
		repo: 'noc-dashboard',
		method: 'api-sort',
		tagRegex: /^desktop-v/,
		perPage: 100,
	},
	urls: [
		'https://github.com/ronaldgoodchild/noc-dashboard/releases/download/{github.rawTag}/NOC-Dashboard-{version}-win64.exe',
	],
});

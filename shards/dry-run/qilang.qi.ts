export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'qilang-project',
		repo: 'qi',
		method: 'api-list',
		kind: 'all',
	},
	urls: [
		'https://github.com/qilang-project/qi/releases/download/{version}/qi-{version}-windows-x64.zip',
	],
});

export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sdercolin',
		repo: 'recstar',
	},
	urls: [
		'https://github.com/sdercolin/recstar/releases/download/{version}/recstar-{version}-win64.zip',
	],
});

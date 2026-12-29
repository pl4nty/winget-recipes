export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'vshvedov',
		repo: 'rhun',
	},
	urls: [
		'https://github.com/vshvedov/rhun/releases/download/v{version}/rhun-{version}-windows-x86_64.zip',
	],
});

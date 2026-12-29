export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'flyflippy-prog',
		repo: 'dotcheck',
	},
	urls: [
		'https://github.com/flyflippy-prog/dotcheck/releases/download/v{version}/dotcheck-{version}-win-x64.zip',
	],
});

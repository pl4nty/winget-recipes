export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'asgardex',
		repo: 'asgardex-desktop',
	},
	urls: [
		'https://github.com/asgardex/asgardex-desktop/releases/download/v{version}/ASGARDEX-{version}-win.exe',
	],
});

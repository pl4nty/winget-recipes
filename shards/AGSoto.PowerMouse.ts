export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'agsoto',
		repo: 'PowerMouse',
	},
	urls: [
		'https://github.com/agsoto/PowerMouse/releases/download/v{version}/PowerMouse-{version}-win-x64-setup.exe',
	],
});

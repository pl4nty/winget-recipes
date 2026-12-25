export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'GerardoFC8',
		repo: 'apostrophe-for-windows',
	},
	urls: [
		'https://github.com/GerardoFC8/apostrophe-for-windows/releases/download/{github.rawTag}/Elision_{version}_x64-setup.exe',
	],
});

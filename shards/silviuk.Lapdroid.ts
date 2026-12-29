export default defineShard({
	strategy: 'github-release',
	version: '{version}.0',
	github: {
		owner: 'silviuk',
		repo: 'lapdroid',
	},
	urls: [
		'https://github.com/silviuk/lapdroid/releases/download/v{version}/Lapdroid-Setup.exe',
	],
});

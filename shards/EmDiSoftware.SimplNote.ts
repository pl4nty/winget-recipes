export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AdamAnomatik',
		repo: 'SimplNote-Releases',
	},
	version: '{version}.0',
	urls: [
		'https://github.com/AdamAnomatik/SimplNote-Releases/releases/download/{github.rawTag}/SimplNote-{version}-win-x64-setup.exe',
	],
});

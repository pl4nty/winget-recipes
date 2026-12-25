export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AdamAnomatik',
		repo: 'SimplPlayer-Releases',
	},
	version: '{version}.0',
	urls: [
		'https://github.com/AdamAnomatik/SimplPlayer-Releases/releases/download/{github.rawTag}/SimplPlayer-{version}-win-x64-setup.exe',
	],
});

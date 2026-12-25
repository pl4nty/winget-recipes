export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'maotoumao',
		repo: 'MusicFreeDesktop',
	},
	urls: [
		'https://github.com/maotoumao/MusicFreeDesktop/releases/download/v{version}/MusicFree-{version}-win32-x64-setup.exe',
	],
});

export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'xmoto',
		repo: 'xmoto',
	},
	urls: [
		'https://github.com/xmoto/xmoto/releases/download/{github.rawTag}/xmoto-{version}-win32-setup.exe',
	],
});

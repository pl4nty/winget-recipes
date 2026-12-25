export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'xmegz',
		repo: 'MndpTray',
	},
	version: {
		source: 'file',
	},
	urls: [
		'https://github.com/xmegz/MndpTray/releases/download/{github.rawTag}/MndpTray.Core.Full.exe',
	],
});

export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'shanewas',
		repo: 'wslx',
	},
	urls: [
		'https://github.com/shanewas/wslx/releases/download/{github.rawTag}/wslx_{version}_windows_amd64.zip',
		'https://github.com/shanewas/wslx/releases/download/{github.rawTag}/wslx_{version}_windows_arm64.zip',
	],
});

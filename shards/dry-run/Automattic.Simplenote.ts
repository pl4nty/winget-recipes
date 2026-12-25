export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Automattic',
		repo: 'simplenote-electron',
	},
	urls: [
		'https://github.com/Automattic/simplenote-electron/releases/download/v{version}/Simplenote-win-{version}-x64.exe',
		'https://github.com/Automattic/simplenote-electron/releases/download/v{version}/Simplenote-win-store-{version}-x64.appx',
		'https://github.com/Automattic/simplenote-electron/releases/download/v{version}/Simplenote-win-{version}-ia32.exe',
		'https://github.com/Automattic/simplenote-electron/releases/download/v{version}/Simplenote-win-store-{version}-ia32.appx',
	],
});

export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Suwayomi',
		repo: 'Suwayomi-Server',
	},
	urls: [
		'https://github.com/Suwayomi/Suwayomi-Server/releases/download/{github.rawTag}/Suwayomi-Server-v{version}-windows-x64.msi',
	],
	version: 'vv{version}',
});

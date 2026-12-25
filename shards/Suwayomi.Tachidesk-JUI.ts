export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Suwayomi',
		repo: 'Suwayomi-JUI',
	},
	urls: [
		'https://github.com/Suwayomi/Suwayomi-JUI/releases/download/{github.rawTag}/Suwayomi-JUI-windows-x64-{version}.msi',
	],
});

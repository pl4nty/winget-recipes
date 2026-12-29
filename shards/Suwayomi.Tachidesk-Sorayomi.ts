export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Suwayomi',
		repo: 'Tachidesk-Sorayomi',
	},
	urls: [
		'https://github.com/Suwayomi/Tachidesk-Sorayomi/releases/download/{version}/tachidesk-sorayomi-{version}-windows-x64.msi',
	],
});

export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Has-X',
		repo: 'Sensitivity',
	},
	urls: [
		'https://github.com/Has-X/Sensitivity/releases/download/{github.rawTag}/sensitivity-windows-x64-setup.exe',
		'https://github.com/Has-X/Sensitivity/releases/download/{github.rawTag}/sensitivity-windows-arm64-setup.exe',
	],
});

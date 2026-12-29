export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'SCIEN-00',
		repo: 'RadiacodeCompanion',
	},
	urls: [
		'https://github.com/SCIEN-00/RadiacodeCompanion/releases/download/v{version}/radiacode-companion_{version}_win-x64_setup.exe',
		'https://github.com/SCIEN-00/RadiacodeCompanion/releases/download/v{version}/radiacode-companion_{version}_win-arm64_setup.exe',
	],
});

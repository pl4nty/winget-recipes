export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'vergil-lai',
		repo: 'print-bridge',
		tagRegex: /^printbridge-v/,
	},
	urls: [
		'https://github.com/vergil-lai/print-bridge/releases/download/printbridge-v{version}/PrintBridge_{version}_x64_en-US.msi',
		'https://github.com/vergil-lai/print-bridge/releases/download/printbridge-v{version}/PrintBridge_{version}_x64-setup.exe',
	],
});

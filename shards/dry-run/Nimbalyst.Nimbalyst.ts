export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'nimbalyst',
		repo: 'nimbalyst',
	},
	urls: [
		'https://github.com/nimbalyst/nimbalyst/releases/download/v{version}/Nimbalyst-Windows-x64.exe',
		'https://github.com/nimbalyst/nimbalyst/releases/download/v{version}/Nimbalyst-Windows-arm64.exe',
	],
});

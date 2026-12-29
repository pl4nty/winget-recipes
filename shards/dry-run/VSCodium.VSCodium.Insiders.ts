export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'VSCodium',
		repo: 'vscodium-insiders',
		method: 'api-list',
		kind: 'prerelease',
		tagRegex: /-insider$/,
	},
	urls: [
		'https://github.com/VSCodium/vscodium-insiders/releases/download/{github.rawTag}/VSCodiumUserSetup-x64-{version}-insider.exe',
		'https://github.com/VSCodium/vscodium-insiders/releases/download/{github.rawTag}/VSCodiumSetup-x64-{version}-insider.exe',
		'https://github.com/VSCodium/vscodium-insiders/releases/download/{github.rawTag}/VSCodiumUserSetup-arm64-{version}-insider.exe',
		'https://github.com/VSCodium/vscodium-insiders/releases/download/{github.rawTag}/VSCodiumSetup-arm64-{version}-insider.exe',
	],
});

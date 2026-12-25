export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'SosomLab',
		repo: 'nexa-beep',
	},
	urls: [
		'https://github.com/SosomLab/nexa-beep/releases/download/v{version}/nexa-beep-{version}-windows-x64-portable.zip',
		'https://github.com/SosomLab/nexa-beep/releases/download/v{version}/nexa-beep-{version}-windows-arm64-portable.zip',
	],
});

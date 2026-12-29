export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'SosomLab',
		repo: 'nexa-coffee',
	},
	urls: [
		'https://github.com/SosomLab/nexa-coffee/releases/download/v{version}/nexa-coffee-{version}-windows-x64-portable.zip',
		'https://github.com/SosomLab/nexa-coffee/releases/download/v{version}/nexa-coffee-{version}-windows-x86-portable.zip',
	],
});

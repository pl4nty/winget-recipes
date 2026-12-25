export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'rugbedbugg',
		repo: 'ResonanceID-cli',
	},
	urls: [
		'https://github.com/rugbedbugg/ResonanceID-cli/releases/download/v{version}/resonanceid-cli-v{version}-windows-x86_64.exe',
	],
});

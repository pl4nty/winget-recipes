export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'codestoryai',
		repo: 'binaries',
	},
	urls: [
		'https://github.com/codestoryai/binaries/releases/download/{version}/AideUserSetup-x64-{version}.exe',
		'https://github.com/codestoryai/binaries/releases/download/{version}/AideSetup-x64-{version}.exe',
		'https://github.com/codestoryai/binaries/releases/download/{version}/AideUserSetup-arm64-{version}.exe',
		'https://github.com/codestoryai/binaries/releases/download/{version}/AideSetup-arm64-{version}.exe',
	],
});

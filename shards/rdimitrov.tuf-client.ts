export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'rdimitrov',
		repo: 'tuf-client-cli',
	},
	urls: [
		'https://github.com/rdimitrov/tuf-client-cli/releases/download/{github.rawTag}/tuf-client_{version}_windows_amd64.zip',
		'https://github.com/rdimitrov/tuf-client-cli/releases/download/{github.rawTag}/tuf-client_{version}_windows_arm64.zip',
	],
});

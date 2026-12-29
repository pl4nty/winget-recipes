export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ascending-llc',
		repo: 'jarvis-registry-cli',
	},
	urls: [
		'https://github.com/ascending-llc/jarvis-registry-cli/releases/download/v{version}/jarvis-registry_{version}_windows_amd64.zip',
		'https://github.com/ascending-llc/jarvis-registry-cli/releases/download/v{version}/jarvis-registry_{version}_windows_arm64.zip',
	],
});

export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tuna-os',
		repo: 'bluefin-cli',
	},
	urls: [
		'https://github.com/tuna-os/bluefin-cli/releases/download/v{version}/bluefin-cli_{version}_windows_amd64.zip',
		'https://github.com/tuna-os/bluefin-cli/releases/download/v{version}/bluefin-cli_{version}_windows_arm64.zip',
	],
});

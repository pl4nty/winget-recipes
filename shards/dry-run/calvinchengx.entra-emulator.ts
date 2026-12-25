export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'calvinchengx',
		repo: 'entra-emulator',
	},
	urls: [
		'https://github.com/calvinchengx/entra-emulator/releases/download/v{version}/entra-emulator_{version}_windows_arm64.zip',
		'https://github.com/calvinchengx/entra-emulator/releases/download/v{version}/entra-emulator_{version}_windows_amd64.zip',
	],
});

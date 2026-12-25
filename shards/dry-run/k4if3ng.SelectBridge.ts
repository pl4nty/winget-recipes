export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'k4if3ng',
		repo: 'select-bridge',
	},
	urls: [
		'https://github.com/k4if3ng/select-bridge/releases/download/v{version}/SelectBridge-{version}-windows-x64-setup.exe',
		'https://github.com/k4if3ng/select-bridge/releases/download/v{version}/SelectBridge-{version}-windows-arm64-setup.exe',
	],
});

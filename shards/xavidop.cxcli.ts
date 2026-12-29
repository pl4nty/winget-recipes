export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'xavidop',
		repo: 'dialogflow-cx-cli',
	},
	urls: [
		'https://github.com/xavidop/dialogflow-cx-cli/releases/download/v{version}/cxcli_Windows_arm64.zip',
		'https://github.com/xavidop/dialogflow-cx-cli/releases/download/v{version}/cxcli_Windows_x86_64.zip',
		'https://github.com/xavidop/dialogflow-cx-cli/releases/download/v{version}/cxcli_Windows_i386.zip',
	],
});

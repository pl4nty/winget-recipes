export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'xavidop',
		repo: 'voiceflow-cli',
	},
	urls: [
		'https://github.com/xavidop/voiceflow-cli/releases/download/v{version}/voiceflow_Windows_i386.zip',
		'https://github.com/xavidop/voiceflow-cli/releases/download/v{version}/voiceflow_Windows_x86_64.zip',
		'https://github.com/xavidop/voiceflow-cli/releases/download/v{version}/voiceflow_Windows_arm64.zip',
	],
});

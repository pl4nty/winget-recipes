export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'smallstep',
		repo: 'step-agent',
	},
	urls: [
		'https://github.com/smallstep/step-agent/releases/download/{github.rawTag}/step-agent_amd64.msi',
		'https://github.com/smallstep/step-agent/releases/download/{github.rawTag}/step-agent_arm64.msi',
	],
});

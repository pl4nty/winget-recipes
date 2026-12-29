export default {
	'Smallstep.step-agent': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'smallstep',
			repo: 'step-agent',
		},
		urls: [
			'https://github.com/smallstep/step-agent/releases/download/{github.rawTag}/step-agent_amd64.msi',
			'https://github.com/smallstep/step-agent/releases/download/{github.rawTag}/step-agent_arm64.msi',
		],
	}),
	'Smallstep.step-desktop': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'smallstep',
			repo: 'step-agent',
		},
		urls: [
			'https://github.com/smallstep/step-agent/releases/download/v{version}/step-desktop_amd64.msi',
			'https://github.com/smallstep/step-agent/releases/download/v{version}/step-desktop_arm64.msi',
		],
	}),
};

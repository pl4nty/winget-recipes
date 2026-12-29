export default {
	'RigSmith.ClaudeRigUi': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'rigsmith',
			repo: 'rigsmith',
			method: 'api-list',
			tagRegex: /^ui\/v/,
			perPage: 100,
		},
		urls: [
			'https://github.com/rigsmith/rigsmith/releases/download/{github.rawTag}/claudeRigUi_{version}_windows_amd64.zip',
			'https://github.com/rigsmith/rigsmith/releases/download/{github.rawTag}/claudeRigUi_{version}_windows_arm64.zip',
		],
	}),
	'RigSmith.CodexRig': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'rigsmith',
			repo: 'rigsmith',
		},
		urls: [
			'https://github.com/rigsmith/rigsmith/releases/download/{github.rawTag}/codexrig_{version}_windows_amd64.zip',
			'https://github.com/rigsmith/rigsmith/releases/download/{github.rawTag}/codexrig_{version}_windows_arm64.zip',
		],
	}),
};

export default {
	'agentjp.bdinfo-rs': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'agentjp',
			repo: 'bdinfo-rs',
			method: 'api-list',
			kind: 'all',
		},
		urls: [
			'https://github.com/agentjp/bdinfo-rs/releases/download/v{version}/bdinfo-rs-x86_64-pc-windows-msvc.zip',
			'https://github.com/agentjp/bdinfo-rs/releases/download/v{version}/bdinfo-rs-aarch64-pc-windows-msvc.zip',
		],
	}),
	'agentjp.bdinfo-rs-gui': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'agentjp',
			repo: 'bdinfo-rs',
			tagRegex: /^gui-v/,
			method: 'api-list',
			kind: 'all',
		},
		urls: [
			'https://github.com/agentjp/bdinfo-rs/releases/download/{github.rawTag}/bdinfo-rs-gui-x86_64-pc-windows-msvc.msi',
			'https://github.com/agentjp/bdinfo-rs/releases/download/{github.rawTag}/bdinfo-rs-gui-aarch64-pc-windows-msvc.msi',
		],
	}),
};

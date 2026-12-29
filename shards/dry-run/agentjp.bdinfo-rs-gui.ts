export default defineShard({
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
});

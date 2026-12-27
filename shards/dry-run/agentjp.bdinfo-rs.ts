export default defineShard({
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
});

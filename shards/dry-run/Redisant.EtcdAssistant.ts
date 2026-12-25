export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'chenjing1294',
		repo: 'etcd-assistant-release',
	},
	urls: [
		'https://github.com/chenjing1294/etcd-assistant-release/releases/download/v{version}/EA-{version}-windows.zip',
	],
});

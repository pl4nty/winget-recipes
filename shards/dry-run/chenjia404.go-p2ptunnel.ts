export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'chenjia404',
		repo: 'go-p2ptunnel',
	},
	urls: [
		'https://github.com/chenjia404/go-p2ptunnel/releases/download/v{version}/go-p2ptunnel_{version}_windows_386.zip',
		'https://github.com/chenjia404/go-p2ptunnel/releases/download/v{version}/go-p2ptunnel_{version}_windows_amd64.zip',
	],
});

export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'chuccp',
		repo: 'win-sshpass',
	},
	urls: [
		'https://github.com/chuccp/win-sshpass/releases/download/v{version}/win-sshpass-v{version}-amd64.zip',
		'https://github.com/chuccp/win-sshpass/releases/download/v{version}/win-sshpass-v{version}-arm64.zip',
	],
});

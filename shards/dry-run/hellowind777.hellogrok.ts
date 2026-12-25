export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'hellowind777',
		repo: 'hellogrok',
	},
	urls: [
		'https://github.com/hellowind777/hellogrok/releases/download/v{version}/hellogrok-windows-amd64.exe',
		'https://github.com/hellowind777/hellogrok/releases/download/v{version}/hellogrok-windows-arm64.exe',
	],
});

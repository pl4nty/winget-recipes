export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Devolutions',
		repo: 'devolutions-gateway',
	},
	urls: [
		'https://github.com/Devolutions/devolutions-gateway/releases/download/v{version}/jetsocat-{version}-windows-x64.zip',
		'https://github.com/Devolutions/devolutions-gateway/releases/download/v{version}/jetsocat-{version}-windows-arm64.zip',
	],
});

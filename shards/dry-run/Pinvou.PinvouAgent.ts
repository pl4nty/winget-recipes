export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Pinvou',
		repo: 'pinvou-agent',
	},
	urls: [
		'https://github.com/Pinvou/pinvou-agent/releases/download/v{version}/pinvou-agent_{version}-windows-x64-setup.exe',
	],
});

export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'amanthanvi',
		repo: 'noctty',
	},
	urls: [
		'https://github.com/amanthanvi/noctty/releases/download/v{version}/noctty-{version}-windows-x64-setup.exe',
		'https://github.com/amanthanvi/noctty/releases/download/v{version}/noctty-{version}-windows-arm64-setup.exe',
	],
});

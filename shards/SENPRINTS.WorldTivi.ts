export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ptrinh',
		repo: 'worldtivi-public',
	},
	urls: [
		'https://github.com/ptrinh/worldtivi-public/releases/download/v{version}/WorldTivi-{version}-windows-setup.exe',
		'https://github.com/ptrinh/worldtivi-public/releases/download/v{version}/WorldTivi-{version}-windows-arm64-setup.exe',
	],
});

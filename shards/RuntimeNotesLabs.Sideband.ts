export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'runtimenoteslabs',
		repo: 'sideband-public',
	},
	urls: [
		'https://github.com/runtimenoteslabs/sideband-public/releases/download/v{version}/sideband.exe',
	],
});

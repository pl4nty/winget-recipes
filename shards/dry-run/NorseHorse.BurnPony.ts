export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'norsehorse-dev',
		repo: 'BurnPonyDesktop',
	},
	urls: [
		'https://github.com/norsehorse-dev/BurnPonyDesktop/releases/download/v{version}/BurnPony-windows.msi',
	],
});

export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'norsehorse-dev',
		repo: 'PGPonyDesktop',
	},
	urls: [
		'https://github.com/norsehorse-dev/PGPonyDesktop/releases/download/v{version}/PGPony-windows.msi',
	],
});

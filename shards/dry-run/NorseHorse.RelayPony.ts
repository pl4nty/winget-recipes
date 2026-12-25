export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'norsehorse-dev',
		repo: 'RelayPonyDesktop',
	},
	urls: [
		'https://github.com/norsehorse-dev/RelayPonyDesktop/releases/download/v{version}/RelayPony-windows.msi',
	],
});

export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'cjerrington',
		repo: 'net-check',
	},
	urls: [
		'https://github.com/cjerrington/net-check/releases/download/v{version}/Network-Status-Check.msi',
	],
});

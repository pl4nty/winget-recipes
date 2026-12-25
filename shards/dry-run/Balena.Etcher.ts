export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'balena-io',
		repo: 'etcher',
	},
	urls: [
		'https://github.com/balena-io/etcher/releases/download/v{version}/balenaEtcher-{version}.Setup.exe',
	],
});

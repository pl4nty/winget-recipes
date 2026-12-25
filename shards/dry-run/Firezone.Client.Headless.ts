export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'firezone',
		repo: 'firezone',
		method: 'api-list',
		perPage: 100,
		tagRegex: /^headless-client-/,
	},
	urls: [
		'https://github.com/firezone/firezone/releases/download/{github.rawTag}/firezone-client-headless-windows_{version}_x86_64.exe',
	],
});

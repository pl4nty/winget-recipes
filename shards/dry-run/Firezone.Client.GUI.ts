export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'firezone',
		repo: 'firezone',
		method: 'api-list',
		tagRegex: /^gui-client-(?=\d)/,
		perPage: 100,
	},
	urls: [
		'https://github.com/firezone/firezone/releases/download/{github.rawTag}/firezone-client-gui-windows_{version}_x86_64.msi',
		'https://github.com/firezone/firezone/releases/download/{github.rawTag}/firezone-client-gui-windows_{version}_aarch64.msi',
	],
});

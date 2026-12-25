export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'lidge-jun',
		repo: 'opencodex',
	},
	urls: [
		'https://github.com/lidge-jun/opencodex/releases/download/v{version}/OpenCodex-{version}-windows-x64.msi',
	],
});

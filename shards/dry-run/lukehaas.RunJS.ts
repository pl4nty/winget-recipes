export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'lukehaas',
		repo: 'RunJS',
	},
	urls: [
		'https://github.com/lukehaas/RunJS/releases/download/v{version}/RunJS-Setup-{version}.exe',
	],
});

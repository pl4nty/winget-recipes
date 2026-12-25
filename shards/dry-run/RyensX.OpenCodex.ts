export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'RyensX',
		repo: 'OpenCodex',
	},
	urls: [
		'https://github.com/RyensX/OpenCodex/releases/download/{version}/OpenCodex.Setup.{version}.exe',
	],
});

export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'caniko',
		repo: 'sorrel',
	},
	urls: [
		'https://github.com/caniko/sorrel/releases/download/{version}/sorrel-{version}-x86_64-windows.zip',
	],
});

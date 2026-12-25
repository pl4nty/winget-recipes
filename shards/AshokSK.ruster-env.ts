export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Ashoksk029',
		repo: 'ruster-env',
	},
	urls: [
		'https://github.com/Ashoksk029/ruster-env/releases/download/{github.rawTag}/ruster-env-windows-x64.zip',
	],
});

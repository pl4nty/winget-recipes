export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'odin-lang',
		repo: 'Odin',
	},
	urls: [
		'https://github.com/odin-lang/Odin/releases/download/{version}/odin-windows-amd64-{version}.zip',
	],
});

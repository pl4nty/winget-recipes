export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mertcreates',
		repo: 'Steam-Library-Manager',
	},
	urls: [
		'https://github.com/mertcreates/Steam-Library-Manager/releases/download/{github.rawTag}/Steam.Library.Manager.zip',
	],
});

export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'shaka-project',
		repo: 'shaka-packager',
	},
	urls: [
		'https://github.com/shaka-project/shaka-packager/releases/download/v{version}/mpd_generator-win-x64.exe',
	],
});

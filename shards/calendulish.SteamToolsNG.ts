export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'calendulish',
		repo: 'steam-tools-ng',
	},
	urls: [
		'https://github.com/calendulish/steam-tools-ng/releases/download/{github.rawTag}/steam-tools-ng-setup.exe',
	],
});

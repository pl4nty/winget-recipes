export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jellyfin-archive',
		repo: 'jellyamp',
	},
	urls: [
		'https://github.com/jellyfin-archive/jellyamp/releases/download/{github.rawTag}/jellyamp-{version}-install.exe',
	],
});

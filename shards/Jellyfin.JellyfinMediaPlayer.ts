export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jellyfin',
		repo: 'jellyfin-desktop',
	},
	urls: [
		'https://github.com/jellyfin/jellyfin-desktop/releases/download/v{version}/JellyfinMediaPlayer-{version}-windows-x64.exe',
	],
});

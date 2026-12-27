export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'edonahue',
		repo: 'Discogs_Spinner',
	},
	urls: [
		'https://github.com/edonahue/Discogs_Spinner/releases/download/v{version}/Discogs.Spinner_{version}_x64-setup.exe',
		'https://github.com/edonahue/Discogs_Spinner/releases/download/v{version}/Discogs.Spinner_{version}_x64_en-US.msi',
	],
});

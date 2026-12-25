export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jitwxs',
		repo: '163MusicLyrics',
		method: 'api-sort',
		assetRegex:
			/^(?:MusicLyricApp\-v\d+\.\d+\-win\-x64\.zip|MusicLyricApp\-v\d+\.\d+\-win\-x86\.zip)$/i,
	},
});

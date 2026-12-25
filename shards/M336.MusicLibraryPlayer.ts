export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'M336G',
		repo: 'music-library-player-app',
		method: 'api-sort',
		perPage: 100,
		tagRegex: /^v?(?=\d)/,
		assetRegex:
			/^(?:music-library-player-app_[\w.+-]+_x64-setup\.exe|music-library-player-app_[\w.+-]+_arm64-setup\.exe)$/i,
	},
});

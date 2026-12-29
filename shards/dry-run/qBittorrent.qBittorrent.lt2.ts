export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'qbittorrent',
		repo: 'qBittorrent',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.exe$/i,
	},
});

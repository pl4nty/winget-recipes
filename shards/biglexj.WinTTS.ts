export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'biglexj',
		repo: 'WinTTS',
		method: 'api-sort',
		assetRegex: /^(?:WinTTS\.exe)$/i,
	},
});

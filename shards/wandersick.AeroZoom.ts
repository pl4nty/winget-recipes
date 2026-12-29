export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'wandersick',
		repo: 'aerozoom',
		method: 'api-latest',
		assetRegex: /^AeroZoom_v[\w.]+_silent_installer\.exe$/i,
	},
});

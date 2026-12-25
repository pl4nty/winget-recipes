export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'oleksis',
		repo: 'youtube-dl-gui',
		method: 'api-latest',
		assetRegex: /^yt-dlg-[\d.]+\.msi$/i,
	},
});

export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'deskfiler',
		repo: 'deskfiler',
		method: 'api-latest',
		assetRegex: /^Deskfiler-Setup-[\d.]+\.exe$/,
	},
});

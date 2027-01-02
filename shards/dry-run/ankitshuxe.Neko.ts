export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ankitshuxe',
		repo: 'neko.exe',
		method: 'api-latest',
		assetRegex: /^neko-windows-amd64\.exe$/,
	},
});

export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'stella-emu',
		repo: 'stella',
		method: 'api-latest',
		assetRegex: /^Stella-[\w.]+-(?:windows\.zip|x64\.exe)$/i,
	},
});

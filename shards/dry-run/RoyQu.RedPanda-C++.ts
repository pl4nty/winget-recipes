export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'royqh1979',
		repo: 'RedPanda-CPP',
		method: 'api-latest',
		assetRegex: /^(?:RedPanda\.C\+\+\.\d+(?:[._]\d+)*\.win32\.MinGW\d+(?:[._]\d+)*\.Setup\.exe|RedPanda\.C\+\+\.\d+(?:[._]\d+)*\.win64\.MinGW\d+(?:[._]\d+)*\.Setup\.exe)$/i,
	},
});

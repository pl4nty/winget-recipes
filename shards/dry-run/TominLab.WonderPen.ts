export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: [
			'https://www.tominlab.com/to/get-file/wonderpen?key=win-ia32',
			'https://www.tominlab.com/to/get-file/wonderpen?key=win-x64',
		],
		regex: /\/WonderPen-v(\d+\.\d+\.\d+)\.\d+-win-(?:ia32|x64)-installer\.exe$/i,
	},
});

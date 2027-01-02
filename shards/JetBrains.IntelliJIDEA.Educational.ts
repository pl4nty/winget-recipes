export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://download.jetbrains.com/idea/ideaIE-2022.2.2.exe'],
		regex: /ideaIE-(\d+(?:\.\d+)+)/i,
	},
});

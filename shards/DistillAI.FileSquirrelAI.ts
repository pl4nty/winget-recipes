export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://filesquirrelai.com/trust/',
		regex: /\s*·\s*version\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://filesquirrelai.com/downloads/FileSquirrelAISetup-{version}.exe'],
});

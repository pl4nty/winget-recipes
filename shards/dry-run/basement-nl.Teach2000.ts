export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://www.teach2000.org/install_teach2000.php'],
		regex: /\/releases\/download\/v?(\d+(?:\.\d+)+)\/teach\d+\.exe$/i,
	},
});

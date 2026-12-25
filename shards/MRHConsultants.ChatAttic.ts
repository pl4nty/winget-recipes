export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://atticsuite.com/dl.php?p=cht&f=msi'],
		regex: /\/downloads\/ChatAttic-(\d+(?:\.\d+)+)\.msi$/i,
	},
});

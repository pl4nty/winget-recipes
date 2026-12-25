export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://atticsuite.com/dl.php?p=eml&f=msi'],
		regex: /\/downloads\/EmailAttic-(\d+(?:\.\d+)+)\.msi$/i,
	},
});

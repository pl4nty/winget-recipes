export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://atticsuite.com/dl.php?p=doc&f=msi'],
		regex: /\/downloads\/DocAttic-(?<version>\d+(?:\.\d+)+)\.msi$/i,
	},
});

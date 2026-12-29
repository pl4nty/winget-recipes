export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://atticsuite.com/dl.php?p=con&f=msi'],
		regex: /\/downloads\/ContactAttic-(?<version>\d+(?:\.\d+)+)\.msi$/i,
	},
});

export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://atticsuite.com/dl.php?p=pic&f=msi'],
		regex: /\/downloads\/PictureAttic-(\d+(?:\.\d+)+)\.msi$/i,
	},
});

export default defineShard({
	strategy: 'redirect-match',
	version: '{version|_|.}',
	redirectMatch: {
		url: ['http://download.snapform.com/snaptax/form685.php'],
		regex: /_(\d+(?:_\d+)+)/i,
	},
});

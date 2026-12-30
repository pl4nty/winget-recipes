export default defineShard({
	strategy: 'static',
	version: {
		source: 'file',
	},
	urls: ['https://www.isobuster.com/dl.php?d=isobuster.com&v=1&l=0'],
});

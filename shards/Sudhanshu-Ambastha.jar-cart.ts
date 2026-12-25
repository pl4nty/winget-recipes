export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Sudhanshu-Ambastha',
		repo: 'jar-cart',
	},
	urls: [
		'https://github.com/Sudhanshu-Ambastha/jar-cart/releases/download/v{version}/jar-cart-x86_64-windows.zip',
	],
});

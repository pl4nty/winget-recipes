export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dogecoin',
		repo: 'dogecoin',
	},
	urls: [
		'https://github.com/dogecoin/dogecoin/releases/download/v{version}/dogecoin-{version}-win64-setup-unsigned.exe',
	],
});

export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mr-karan',
		repo: 'doggo',
	},
	urls: [
		'https://github.com/mr-karan/doggo/releases/download/v{version}/doggo-windows-i386.zip',
		'https://github.com/mr-karan/doggo/releases/download/v{version}/doggo-windows-x86_64.zip',
	],
});

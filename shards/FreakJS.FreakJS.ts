export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'lucas-s-santos',
		repo: 'FreakJS',
	},
	urls: [
		'https://github.com/lucas-s-santos/FreakJS/releases/download/v{version}/freakjs-windows-x64.exe',
	],
});

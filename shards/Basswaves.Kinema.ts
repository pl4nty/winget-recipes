export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'basswaves',
		repo: 'skrin',
	},
	urls: [
		'https://github.com/basswaves/skrin/releases/download/v{version}/skrin-windows-x64-setup.exe',
	],
});

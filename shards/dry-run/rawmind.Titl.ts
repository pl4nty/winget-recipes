export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'rawmind',
		repo: 'titl',
	},
	urls: [
		'https://github.com/rawmind/titl/releases/download/v{version}/titl-windows-x64.exe',
	],
});

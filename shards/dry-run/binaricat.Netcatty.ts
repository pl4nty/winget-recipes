export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'binaricat',
		repo: 'Netcatty',
	},
	urls: [
		'https://github.com/binaricat/Netcatty/releases/download/v{version}/Netcatty-{version}-win-x64.exe',
	],
});

export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jpicklyk',
		repo: 'LogTapper',
	},
	urls: [
		'https://github.com/jpicklyk/LogTapper/releases/download/v{version}/LogTapper_{version}_x64-setup.exe',
	],
});

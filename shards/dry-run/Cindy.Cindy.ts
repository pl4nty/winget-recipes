export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'makecindy',
		repo: 'cindy',
	},
	urls: [
		'https://github.com/makecindy/cindy/releases/download/v{version}/cindy-{version}-win32-x64-global.exe',
	],
});

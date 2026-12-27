export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'travisgoodspeed',
		repo: 'maskromtool',
		method: 'api-list',
		kind: 'all',
	},
	urls: [
		'https://github.com/travisgoodspeed/maskromtool/releases/download/v{version}/maskromtool-win-x64.zip',
		'https://github.com/travisgoodspeed/maskromtool/releases/download/v{version}/maskromtool-win-arm64.zip',
	],
});

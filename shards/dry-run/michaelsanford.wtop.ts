export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'michaelsanford',
		repo: 'wtop',
	},
	urls: [
		'https://github.com/michaelsanford/wtop/releases/download/v{version}/wtop-v{version}-windows-amd64.exe',
		'https://github.com/michaelsanford/wtop/releases/download/v{version}/wtop-v{version}-windows-arm64.exe',
	],
});

export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'yhay81',
		repo: 'sqrail',
	},
	urls: [
		'https://github.com/yhay81/sqrail/releases/download/v{version}/sqrail-v{version}-windows-x86_64.zip',
		'https://github.com/yhay81/sqrail/releases/download/v{version}/sqrail-v{version}-windows-arm64.zip',
	],
});

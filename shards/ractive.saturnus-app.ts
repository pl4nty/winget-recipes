export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ractive',
		repo: 'saturnus',
	},
	urls: [
		'https://github.com/ractive/saturnus/releases/download/v{version}/saturnus_{version}_x64-setup.exe',
		'https://github.com/ractive/saturnus/releases/download/v{version}/saturnus_{version}_arm64-setup.exe',
	],
});

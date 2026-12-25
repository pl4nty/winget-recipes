export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'chuthree',
		repo: 'brew-guide',
	},
	urls: [
		'https://github.com/chuthree/brew-guide/releases/download/v{version}/BrewGuide_{version}_windows_x64.exe',
	],
});

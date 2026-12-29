export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Tunainvader',
		repo: 'craftimon-studio-downloads',
	},
	urls: [
		'https://github.com/Tunainvader/craftimon-studio-downloads/releases/download/v{version}/craftimon-studio-{version}-setup-x64.exe',
	],
});

export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sasou-web',
		repo: 'Mira',
	},
	urls: [
		'https://github.com/sasou-web/Mira/releases/download/v{version}/Mira-{version}-win-x64-setup.exe',
	],
});

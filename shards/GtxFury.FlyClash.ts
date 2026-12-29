export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Devi766',
		repo: 'Diodos',
	},
	urls: [
		'https://github.com/Devi766/Diodos/releases/download/v{version}/FlyClash-{version}-x64-setup.exe',
	],
});

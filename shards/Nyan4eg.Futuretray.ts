export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Nyan4eg',
		repo: 'Futuretray',
	},
	urls: [
		'https://github.com/Nyan4eg/Futuretray/releases/download/v{version}/FuturetraySetup-{version}.exe',
	],
});

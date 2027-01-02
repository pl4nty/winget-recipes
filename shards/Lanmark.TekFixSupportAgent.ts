export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Tekfixai',
		repo: 'tekfix-releases',
	},
	urls: [
		'https://github.com/Tekfixai/tekfix-releases/releases/download/v{version}/LanmarkTekFixSetup_v{version}_Silent.exe',
	],
});

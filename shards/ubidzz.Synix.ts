export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ubidzz',
		repo: 'Synix-Control-Panel',
	},
	urls: [
		'https://github.com/ubidzz/Synix-Control-Panel/releases/download/v{version}/SynixSetup.msi',
	],
});

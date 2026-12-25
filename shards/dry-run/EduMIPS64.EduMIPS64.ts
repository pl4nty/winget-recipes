export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'EduMIPS64',
		repo: 'edumips64',
	},
	urls: [
		'https://github.com/EduMIPS64/edumips64/releases/download/v{version}/EduMIPS64-{version}.msi',
	],
});

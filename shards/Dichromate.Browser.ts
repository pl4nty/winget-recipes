export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'NuclearDevelopers',
		repo: 'Dichromate',
	},
	urls: [
		'https://github.com/NuclearDevelopers/Dichromate/releases/download/{github.rawTag}/dichromate-{version}.exe',
	],
});

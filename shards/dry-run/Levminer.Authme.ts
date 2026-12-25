export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Levminer',
		repo: 'authme',
	},
	urls: [
		'https://github.com/Levminer/authme/releases/download/{version}/authme-{version}-windows-x64.msi',
	],
});

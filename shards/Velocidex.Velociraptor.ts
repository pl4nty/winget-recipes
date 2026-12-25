export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Velocidex',
		repo: 'velociraptor',
	},
	urls: [
		'https://github.com/Velocidex/velociraptor/releases/download/{github.rawTag}/velociraptor-{github.rawTag}-windows-amd64.msi',
	],
});

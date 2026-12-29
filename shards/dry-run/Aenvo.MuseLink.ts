export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Aenvo',
		repo: 'MuseLink',
	},
	urls: [
		'https://github.com/Aenvo/MuseLink/releases/download/v{version}/MuseLink-{version}-windows-x64-setup.exe',
	],
});

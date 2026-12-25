export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ErnieBernie10',
		repo: 'RDPilot',
	},
	urls: [
		'https://github.com/ErnieBernie10/RDPilot/releases/download/v{version}/RDPilot-Setup-{version}-win-x64.exe',
	],
});

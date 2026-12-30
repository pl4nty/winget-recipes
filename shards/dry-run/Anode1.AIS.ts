export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Anode1',
		repo: 'ais',
	},
	urls: [
		'https://github.com/Anode1/ais/releases/download/v{version}/ais-v{version}-windows-x86_64-setup.exe',
	],
});

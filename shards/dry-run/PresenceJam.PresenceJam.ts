export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Carme99',
		repo: 'PresenceJam-Desktop',
	},
	urls: [
		'https://github.com/Carme99/PresenceJam-Desktop/releases/download/v{version}/PresenceJam-v{version}-setup.exe',
		'https://github.com/Carme99/PresenceJam-Desktop/releases/download/v{version}/PresenceJam-v{version}.msi',
	],
});

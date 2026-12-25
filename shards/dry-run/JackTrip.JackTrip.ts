export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jacktrip',
		repo: 'jacktrip',
	},
	urls: [
		'https://github.com/jacktrip/jacktrip/releases/download/v{version}/JackTrip-v{version}-Windows-x64-binary.zip',
		'https://github.com/jacktrip/jacktrip/releases/download/v{version}/JackTrip-v{version}-Windows-x64-signed-installer.exe',
		'https://github.com/jacktrip/jacktrip/releases/download/v{version}/JackTrip-v{version}-Windows-x64-installer.msi',
	],
});

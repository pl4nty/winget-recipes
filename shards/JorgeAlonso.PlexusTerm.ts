export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jorgealonsodev',
		repo: 'PlexusTerm',
	},
	urls: [
		'https://github.com/jorgealonsodev/PlexusTerm/releases/download/v{version}/plexusterm_{version}_windows_x86_64.msi',
		'https://github.com/jorgealonsodev/PlexusTerm/releases/download/v{version}/plexusterm_{version}_windows_x86_64-setup.exe',
	],
});

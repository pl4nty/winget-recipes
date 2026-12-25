export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'espanso',
		repo: 'espanso',
	},
	urls: [
		'https://github.com/espanso/espanso/releases/download/v{version}/Espanso-Win-Installer-x86_64.exe',
	],
});

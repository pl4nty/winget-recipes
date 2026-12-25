export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Horace-Maxwell',
		repo: 'Horosa-Windows',
	},
	urls: [
		'https://github.com/Horace-Maxwell/Horosa-Windows/releases/download/v{version}/Horosa-Setup-{version}.exe',
	],
});

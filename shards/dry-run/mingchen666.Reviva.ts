export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mingchen666',
		repo: 'Reviva',
	},
	urls: [
		'https://github.com/mingchen666/Reviva/releases/download/v{version}/Reviva-Windows-{version}-x64-Setup.exe',
	],
});

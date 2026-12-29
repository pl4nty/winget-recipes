export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'neosubhamoy',
		repo: 'pytubepp-helper',
		tagRegex: /-beta$/,
	},
	urls: [
		'https://github.com/neosubhamoy/pytubepp-helper/releases/download/{github.rawTag}/pytubepp-helper_{version}_x64-setup.exe',
	],
});

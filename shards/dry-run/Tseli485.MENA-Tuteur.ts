export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Tseli485',
		repo: 'cgra-mena-platform',
	},
	urls: [
		'https://github.com/Tseli485/cgra-mena-platform/releases/download/v{version}/MENA-Tuteur-Windows.exe',
	],
});

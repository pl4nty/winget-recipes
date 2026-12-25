export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ra3xdh',
		repo: 'qucs_s',
	},
	urls: [
		'https://github.com/ra3xdh/qucs_s/releases/download/{version}/Qucs-S-{version}-win64-setup.exe',
	],
});

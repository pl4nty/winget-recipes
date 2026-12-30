export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'OniverseDesign',
		repo: 'onicord',
	},
	urls: [
		'https://github.com/OniverseDesign/onicord/releases/download/v{version}/Onicord-Setup-{version}.exe',
	],
});

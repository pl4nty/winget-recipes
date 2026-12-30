export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'chrisant996',
		repo: 'clink',
	},
	urls: [
		'https://github.com/chrisant996/clink/releases/download/{github.rawTag}/clink.{version}.fa48d0_setup.exe',
	],
});

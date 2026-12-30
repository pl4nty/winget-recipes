export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ryduxbsbdmc-eng',
		repo: 'provix',
	},
	urls: [
		'https://github.com/ryduxbsbdmc-eng/provix/releases/download/v{version}/Provix-Setup-{version}.exe',
	],
});

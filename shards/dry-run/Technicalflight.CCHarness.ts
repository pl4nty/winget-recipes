export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Technicalflight',
		repo: 'CCHarness',
	},
	urls: [
		'https://github.com/Technicalflight/CCHarness/releases/download/v{version}/CCHarness_{version}_x64_en-US.msi',
	],
});

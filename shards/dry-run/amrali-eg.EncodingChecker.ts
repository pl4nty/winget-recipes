export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'amrali-eg',
		repo: 'EncodingChecker',
	},
	urls: [
		'https://github.com/amrali-eg/EncodingChecker/releases/download/v{version}/EncodingChecker-{version}-framework-dependent.zip',
	],
});

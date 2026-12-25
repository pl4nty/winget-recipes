export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'PrimeBuild-pc',
		repo: 'TweakHub',
	},
	urls: [
		'https://github.com/PrimeBuild-pc/TweakHub/releases/download/v{version}/TweakHub-Setup-{version}.exe',
	],
});

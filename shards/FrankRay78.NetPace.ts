export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'FrankRay78',
		repo: 'NetPace',
	},
	urls: [
		'https://github.com/FrankRay78/NetPace/releases/download/{version}/netpace-{version}-win-x64-aot.zip',
		'https://github.com/FrankRay78/NetPace/releases/download/{version}/netpace-{version}-win-arm64-aot.zip',
	],
});

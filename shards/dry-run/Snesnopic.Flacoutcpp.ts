export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Snesnopic',
		repo: 'flacoutcpp',
	},
	urls: [
		'https://github.com/Snesnopic/flacoutcpp/releases/download/v{version}/flacoutcpp-windows-x64.zip',
		'https://github.com/Snesnopic/flacoutcpp/releases/download/v{version}/flacoutcpp-windows-x86.zip',
		'https://github.com/Snesnopic/flacoutcpp/releases/download/v{version}/flacoutcpp-windows-arm64.zip',
	],
});

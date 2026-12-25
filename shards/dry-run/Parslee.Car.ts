export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Parslee-ai',
		repo: 'car-releases',
	},
	urls: [
		'https://github.com/Parslee-ai/car-releases/releases/download/v{version}/car-win32-x64-msvc.zip',
	],
});

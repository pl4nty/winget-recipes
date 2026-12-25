export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'TrenchBroom',
		repo: 'TrenchBroom',
	},
	urls: [
		'https://github.com/TrenchBroom/TrenchBroom/releases/download/v{version}/TrenchBroom-Win64-AMD64-v{version}-Release.zip',
	],
});

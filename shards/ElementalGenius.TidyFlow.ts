export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ProfessorMoose74',
		repo: 'TidyPackRat',
	},
	urls: [
		'https://github.com/ProfessorMoose74/TidyPackRat/releases/download/v{version}/TidyFlow-{version}-x64-portable.zip',
		'https://github.com/ProfessorMoose74/TidyPackRat/releases/download/v{version}/TidyFlow-{version}-arm64-portable.zip',
	],
});

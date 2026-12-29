export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'SylphxAI',
		repo: 'anymd',
	},
	urls: [
		'https://github.com/SylphxAI/anymd/releases/download/v{version}/anymd-win32-x64-msvc.zip',
	],
});

export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jamesccupps',
		repo: 'Slate',
	},
	urls: [
		'https://github.com/jamesccupps/Slate/releases/download/v{version}/Slate.exe',
	],
});

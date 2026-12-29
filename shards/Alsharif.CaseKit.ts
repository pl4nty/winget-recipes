export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Alsharifs',
		repo: 'case-kit',
	},
	urls: [
		'https://github.com/Alsharifs/case-kit/releases/download/v{version}/case-kit.exe',
	],
});

export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'leozide',
		repo: 'leocad',
	},
	urls: [
		'https://github.com/leozide/leocad/releases/download/v{version}/LeoCAD-Windows-{version}.exe',
	],
});

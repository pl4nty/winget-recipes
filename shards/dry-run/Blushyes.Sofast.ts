export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Blushyes',
		repo: 'sofast-release',
	},
	urls: [
		'https://github.com/Blushyes/sofast-release/releases/download/v{version}/sofast_windows_v{version}_setup.exe',
	],
});

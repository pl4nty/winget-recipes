export default defineShard({
	strategy: 'github-release',
	github: {
		owner: '4ian',
		repo: 'GDevelop',
	},
	urls: [
		'https://github.com/4ian/GDevelop/releases/download/v{version}/GDevelop-5-Setup-{version}.exe',
	],
});

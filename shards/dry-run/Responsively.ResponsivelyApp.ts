export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'responsively-org',
		repo: 'responsively-app-releases',
	},
	urls: [
		'https://github.com/responsively-org/responsively-app-releases/releases/download/v{version}/ResponsivelyApp-Setup-{version}.exe',
	],
});

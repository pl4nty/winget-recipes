export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'yourtablecloth',
		repo: 'TableCloth',
	},
	urls: [
		'https://github.com/yourtablecloth/TableCloth/releases/download/v{version}/TableCloth_{version}.0_Release_x64.exe',
		'https://github.com/yourtablecloth/TableCloth/releases/download/v{version}/TableCloth_{version}.0_Release_arm64.exe',
	],
});

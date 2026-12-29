export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mfmyip',
		repo: 'Monoview',
	},
	urls: [
		'https://github.com/mfmyip/Monoview/releases/download/v{version}/Monoview-{version}-win-x64.msi',
	],
});

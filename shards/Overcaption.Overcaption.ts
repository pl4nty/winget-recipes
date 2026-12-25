export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'overcaption',
		repo: 'overcaption',
	},
	urls: [
		'https://github.com/overcaption/overcaption/releases/download/v{version}/Overcaption-{version}-win-x64.exe',
	],
});

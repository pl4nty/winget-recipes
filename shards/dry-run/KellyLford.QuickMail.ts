export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kellylford',
		repo: 'QuickMail',
	},
	urls: [
		'https://github.com/kellylford/QuickMail/releases/download/v{version}/QuickMail-{version}-win.msi',
		'https://github.com/kellylford/QuickMail/releases/download/v{version}/QuickMail-{version}-win-arm64.msi',
	],
});

export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'objeck',
		repo: 'objeck-lang',
	},
	urls: [
		'https://github.com/objeck/objeck-lang/releases/download/v{version}/objeck-windows-x64_{version}.msi',
		'https://github.com/objeck/objeck-lang/releases/download/v{version}/objeck-windows-x64_{version}.zip',
		'https://github.com/objeck/objeck-lang/releases/download/v{version}/objeck-windows-arm64_{version}.msi',
		'https://github.com/objeck/objeck-lang/releases/download/v{version}/objeck-windows-arm64_{version}.zip',
	],
});

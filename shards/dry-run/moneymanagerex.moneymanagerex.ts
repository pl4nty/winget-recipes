export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'moneymanagerex',
		repo: 'moneymanagerex',
	},
	urls: [
		'https://github.com/moneymanagerex/moneymanagerex/releases/download/v{version}/mmex-{version}-win64.exe',
		'https://github.com/moneymanagerex/moneymanagerex/releases/download/v{version}/mmex-{version}-win64-portable.zip',
		'https://github.com/moneymanagerex/moneymanagerex/releases/download/v{version}/mmex-{version}-win32.exe',
		'https://github.com/moneymanagerex/moneymanagerex/releases/download/v{version}/mmex-{version}-win32-portable.zip',
	],
});

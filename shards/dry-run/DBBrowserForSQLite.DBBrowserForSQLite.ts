export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sqlitebrowser',
		repo: 'sqlitebrowser',
	},
	urls: [
		'https://github.com/sqlitebrowser/sqlitebrowser/releases/download/v{version}/DB.Browser.for.SQLite-v{version}-win32.msi',
		'https://github.com/sqlitebrowser/sqlitebrowser/releases/download/v{version}/DB.Browser.for.SQLite-v{version}-win64.msi',
		'https://github.com/sqlitebrowser/sqlitebrowser/releases/download/v{version}/DB.Browser.for.SQLite-v{version}-arm64.msi',
	],
});

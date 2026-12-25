export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sql-bi',
		repo: 'SQLBI-Whiteboard',
		tagRegex: /^v?(?=\d+\.\d+\.\d+$)/,
	},
	urls: [
		'https://github.com/sql-bi/SQLBI-Whiteboard/releases/download/v{version}/SQLBI.Whiteboard.{version}.x64.msi',
		'https://github.com/sql-bi/SQLBI-Whiteboard/releases/download/v{version}/SQLBI.Whiteboard.{version}.x64-userinstaller.msi',
	],
});

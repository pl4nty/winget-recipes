export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Snesnopic',
		repo: 'rdbcpp',
	},
	urls: [
		'https://github.com/Snesnopic/rdbcpp/releases/download/v{version}/rdbcpp-windows-x64.zip',
		'https://github.com/Snesnopic/rdbcpp/releases/download/v{version}/rdbcpp-windows-x86.zip',
		'https://github.com/Snesnopic/rdbcpp/releases/download/v{version}/rdbcpp-windows-arm64.zip',
	],
});

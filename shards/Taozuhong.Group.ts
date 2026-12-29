function kangaroo(file: string) {
	return defineShard({
		strategy: 'github-release',
		github: {
			owner: 'dbkangaroo',
			repo: 'kangaroo',
		},
		urls: [
			`https://github.com/dbkangaroo/kangaroo/releases/download/v{version}/Kangaroo-${file}-{version}-x86_64.exe`,
		],
	});
}

export default {
	'Taozuhong.KangarooMariaDB': kangaroo('MariaDB'),
	'Taozuhong.KangarooMongoDB': kangaroo('MongoDB'),
	'Taozuhong.KangarooMultiple': kangaroo('Multiple'),
	'Taozuhong.KangarooMySQL': kangaroo('MySQL'),
	'Taozuhong.KangarooOracle': kangaroo('Oracle'),
	'Taozuhong.KangarooPostgreSQL': kangaroo('PostgreSQL'),
	'Taozuhong.KangarooRedis': kangaroo('Redis'),
	'Taozuhong.KangarooSQLite': kangaroo('SQLite'),
	'Taozuhong.KangarooSQLServer': kangaroo('SQLServer'),
};

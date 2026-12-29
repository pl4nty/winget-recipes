export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://www.pgadmin.org/versions.json',
		path: 'pgadmin4.version',
	},
	urls: [
		'https://ftp.postgresql.org/pub/pgadmin/pgadmin4/v{version}/windows/pgadmin4-{version}-x64.exe',
	],
});

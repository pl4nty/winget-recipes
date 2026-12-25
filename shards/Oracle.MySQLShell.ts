export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://dev.mysql.com/downloads/shell/?tpl=version&os=3&version=8.4',
		regex: /mysql-shell-(?<version>8\.4\.\d+)-windows-x86-64bit\.msi/i,
	},
	urls: ['https://cdn.mysql.com/Downloads/MySQL-Shell/mysql-shell-{version}-windows-x86-64bit.msi'],
});

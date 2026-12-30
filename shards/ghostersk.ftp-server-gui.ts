export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'product',
	},
	github: {
		owner: 'ghostersk',
		repo: 'ftp-server-gui',
		method: 'api-latest',
		assetRegex: /^FTP_Server_GUI\.exe$/i,
	},
});

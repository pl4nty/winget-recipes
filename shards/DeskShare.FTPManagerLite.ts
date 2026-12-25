export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://api.new.deskshare.com/en/api/product/ftp-manager-free/',
		path: 'current_version',
	},
	urls: ['https://www.deskshare.com/download/fml/FTPManagerLite.exe'],
	replace: true,
});

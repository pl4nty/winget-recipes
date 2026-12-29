export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://www.arqbackup.com/download/arqbackup/arq7v4windows_update.json',
		path: 'version',
	},
	urls: ['https://www.arqbackup.com/download/arqbackup/Arq{version}.msi'],
});

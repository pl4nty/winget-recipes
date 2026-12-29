export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://www.gpsoft.com.au/endpoints/curVersion.php',
		path: 'release',
	},
	urls: ['https://cdn.gpsoft.com.au/files/Opus13/DOpusInstall-{version}.exe'],
});

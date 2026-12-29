export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://downloads.ibmaspera.com/check/desktop/stable/windows/latest.json',
		path: 'version',
	},
	urls: [
		'https://downloads.ibmaspera.com/dist/desktop/stable/windows/ibm-aspera-desktop-{version}-x64.msi',
	],
});

export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://us.ipevo.com/pages/camcontrol-download',
		regex: /">Version:\s*(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://ipevo-software.s3.us-east-1.amazonaws.com/CamControl/windows/CamControl_Desktop_{version}.msi',
	],
});

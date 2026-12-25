export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://public.setcce.si/proxsign/update/versionSetup',
		regex: /^(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://public.setcce.si/proxsign/update/SETCCE_proXSign_setup_{version}.exe'],
});

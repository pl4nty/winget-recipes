export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.dxatlas.com/OmniRig/',
		regex: />Omni-Rig (?<version>\d+\.\d+)<\/font>/i,
	},
	urls: ['https://www.dxatlas.com/OmniRig/Files/OmniRig.zip'],
});

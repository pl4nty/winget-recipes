export default defineShard({
	strategy: async () => {
		const page = await Anthelion.ky(
			'https://cdn-ffc.oobesaas.adobe.com/core/v1/applications?name=CreativeCloud&platform=win64',
			{ headers: { 'x-adobe-app-id': 'accc-hdcore-desktop' } },
		).text();
		const {
			groups: [version],
		} = Anthelion.match(page, /name="CreativeCloud"[^>]*version="([\d.]+)"|"version":"([\d.]+)"/);

		return { version };
	},
	urls: [
		'https://prod-rel-ffc-ccm.oobesaas.adobe.com/adobe-ffc-external/core/v1/wam/download?sapCode=KCCC&wamFeature=nuj-live',
	],
});

export default defineShard({
	strategy: 'xml',
	xml: {
		url: 'https://pub.springcm.com/published/201305/VersionInfo/docusign%20editv2%20windows',
		path: 'VersionInfo.0._attributes.VersionNumber',
	},
	urls: ['https://tools.springcm.com/sites/default/files/apps/docusign-edit-win-{version}.exe'],
});

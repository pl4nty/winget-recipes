export default defineShard({
	strategy: 'xml',
	xml: {
		url: 'https://www.softwareok.com/pad_en/FontViewOK.xml',
		path: 'XML_DIZ_INFO.0.Program_Info.0.Program_Version.0',
	},
	urls: [
		'https://www.softwareok.com/Download/FontViewOK_Portable.zip',
		'https://www.softwareok.com/Download/FontViewOK_Portable_x64.zip',
	],
	replace: true,
});

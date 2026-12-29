export default defineShard({
	strategy: 'xml',
	xml: {
		url: 'https://www.log4view.com/fileadmin/redaktion/log4view/Log4ViewV2.pad.xml',
		path: 'XML_DIZ_INFO.0.Program_Info.0.Program_Version.0',
	},
	urls: ['XML_DIZ_INFO.0.Web_Info.0.Download_URLs.0.Primary_Download_URL.0'],
});

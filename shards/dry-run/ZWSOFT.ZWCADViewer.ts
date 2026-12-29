export default defineShard({
	strategy: 'xml',
	xml: {
		url: 'https://upgrade-online.zwsoft.cn/zwcadviewer/Viewer/ZwServerUpdateConfig.xml',
		path: 'ServerConfigs.0.ZWCADViewer_X64.0.zh-CN.0._attributes.version',
	},
	urls: ['ServerConfigs.0.ZWCADViewer_X64.0.zh-CN.0._attributes.mspSourceUrl'],
});

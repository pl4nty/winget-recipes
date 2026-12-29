export default defineShard({
	strategy: 'xml',
	xml: {
		url: 'https://link.wacom.com/wdc/update.xml',
		path: 'root.0.win.0.files.0.ArrayElement.0.version.0.value',
	},
	urls: [
		'https://cdn.wacom.com/u/productsupport/drivers/win/professional/WacomTablet_{version}.exe',
	],
});

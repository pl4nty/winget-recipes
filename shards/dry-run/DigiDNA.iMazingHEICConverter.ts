export default defineShard({
	strategy: 'xml',
	version: '{version}.0',
	xml: {
		url: 'https://downloads.imazing.com/com.DigiDNA.iMazingHEICConverterWindows.xml',
		path: 'rss.0.channel.0.item.0.enclosure.0._attributes.sparkle:shortVersionString',
	},
	urls: [
		'https://downloads.imazing.com/windows/iMazing-HEIC-Converter/{version}/iMazing_HEIC_Converter_{version}.exe',
	],
});

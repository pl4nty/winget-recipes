export default defineShard({
	strategy: 'xml',
	version: '{version}.0',
	xml: {
		url: 'https://downloads.imazing.com/com.DigiDNA.iMazingProfileEditorWindows.xml',
		path: 'rss.0.channel.0.item.0.enclosure.0._attributes.sparkle:shortVersionString',
	},
	urls: [
		'https://downloads.imazing.com/windows/iMazing-Profile-Editor/{version}/iMazing_Profile_Editor_{version}.exe',
	],
});

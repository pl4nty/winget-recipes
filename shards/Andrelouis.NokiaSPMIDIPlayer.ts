export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'http://onj3.andrelouis.com/phonetones/Software%20and%20Soundbanks/Software/Nokia/',
		regex: /Nokia%(\d+)SP%20MIDI%20Player\.exe/i,
	},
	urls: [
		'http://onj3.andrelouis.com/phonetones/Software%{version}and%{version}Soundbanks/Software/Nokia/Nokia%{version}SP%{version}MIDI%{version}Player.exe',
	],
	state: {
		source: 'value',
		value: '{version}',
	},
});

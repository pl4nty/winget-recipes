export default {
	'UZ7HO.EasyTerm': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://uz7.ho.ua/packetradio.htm',
			regex: /href="\/apps\/easyterm(?<version>(?<major>\d)(?<minor>\d+))\.zip"/i,
		},
		version: '{captures.major}.{captures.minor}',
		urls: ['https://uz7.ho.ua/apps/easyterm{captures.major}{captures.minor}.zip'],
		releaseNotes: {
			releaseNotesUrl: 'https://uz7.ho.ua/packetradio.htm',
		},
	}),
	'UZ7HO.SoundModem': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://uz7.ho.ua/packetradio.htm',
			regex: /modem_beta\/soundmodem(?<major>\d)(?<minor>\d{2})\.zip/i,
		},
		version: '{captures.major}.{captures.minor}',
		urls: ['https://uz7.ho.ua/modem_beta/soundmodem{captures.major}{captures.minor}.zip'],
	}),
};

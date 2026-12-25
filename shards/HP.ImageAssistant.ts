export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://ftp.ext.hp.com/pub/caps-softpaq/cmit/HPIA.html',
		regex: /hp-hpia-(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://hpia.hpcloud.hp.com/downloads/hpia/hp-hpia-{version}.exe'],
});

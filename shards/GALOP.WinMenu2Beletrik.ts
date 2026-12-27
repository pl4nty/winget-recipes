export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.galop.cz/soubory.php?produkt=23',
		regex: /href="\.\/download\/\.\/wm2-(?<version>\d{4})-(?<day>\d{2})\.exe"/i,
	},
	version: '2.0.{captures.version}.{captures.day}',
	urls: ['https://upd.galop.cz/download/wm2-{captures.version}-{captures.day}.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.galop.cz/novinky.php',
	},
});

export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://education.ti.com/en/software/details/en/82035809F7E6474099944056CCB01C20/ti-nspire_computerlink.html',
		regex: /ti-nspire\/(?<folder>[\d.]+)\/TINspireComputerLink-(?<version>\d+(?:\.\d+)+)\.exe/,
	},
	urls: [
		'https://d13g8g4x8s9rc1.cloudfront.net/downloads/files/cdn/ti-nspire/{captures.folder}/TINspireComputerLink-{version}.exe',
	],
});
